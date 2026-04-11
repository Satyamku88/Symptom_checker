from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pickle
import numpy as np
import os
from dotenv import load_dotenv
import supabase

load_dotenv()

# Initialize Supabase Admin Client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase_client = None
if SUPABASE_URL and SUPABASE_KEY:
    try:
        supabase_client = supabase.create_client(SUPABASE_URL, SUPABASE_KEY)
        print("Connected to Supabase")
    except Exception as e:
        print("Error connecting to Supabase:", e)

app = FastAPI(title="AI Healthcare Assistant API")

# Setup CORS to allow Next.js frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model Configuration
MODEL_PATH = "symptom_model.pkl"
TRAINING_DATA_PATH = "Training.csv"
model = None
trained_symptoms = []

# Load the Exact 132 Features from CSV Header
def load_symptom_features():
    global trained_symptoms
    try:
        if os.path.exists(TRAINING_DATA_PATH):
            with open(TRAINING_DATA_PATH, "r") as f:
                header = f.readline().strip()
                # Split by comma and drop 'prognosis' which is the target column
                features = [s.strip() for s in header.split(",")]
                if features[-1] == 'prognosis':
                    features = features[:-1]
                trained_symptoms = features
                print(f"Loaded {len(trained_symptoms)} symptoms from dataset.")
    except Exception as e:
        print(f"Error loading {TRAINING_DATA_PATH}: {e}")

load_symptom_features()

# Attempt to load right away (or it can be loaded dynamically)
try:
    if os.path.exists(MODEL_PATH):
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
            print("ML Model loaded successfully.")
except Exception as e:
    print("Could not load model:", e)

class SymptomInput(BaseModel):
    symptoms: list[str]

class PredictionOutput(BaseModel):
    disease: str
    risk: str

def get_risk_level(disease: str) -> str:
    high_risk = ["Malaria", "Dengue", "COVID-19", "Heart attack", "Paralysis (brain hemorrhage)", "Hepatitis C", "Hepatitis D", "Hepatitis E", "Pneumonia", "Tuberculosis"]
    medium_risk = ["Typhoid", "Bronchial Asthma", "Jaundice", "Hepatitis A", "Hepatitis B", "Alcoholic hepatitis"]
    # Check lowercased versions for safety
    d_lower = disease.lower()
    for hr in high_risk:
        if d_lower == hr.lower(): return "High"
    for mr in medium_risk:
        if d_lower == mr.lower(): return "Medium"
    return "Low"

def extract_symptoms_nlp(user_text: str) -> list:
    """ Basic NLP: map free-text to exact feature columns. """
    user_text = user_text.lower()
    matched_indices = []
    
    for i, symptom in enumerate(trained_symptoms):
        human_readable = symptom.replace("_", " ").replace("  ", " ").strip()
        # If the symptom name (like "skin rash") is in the user's sentence
        if human_readable in user_text or symptom in user_text:
            matched_indices.append(i)
            
    return matched_indices

@app.post("/predict", response_model=PredictionOutput)
def predict_disease(input_data: SymptomInput):
    global model, trained_symptoms
    
    if not model and os.path.exists(MODEL_PATH):
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
            
    if not trained_symptoms:
        load_symptom_features()

    if not model or not trained_symptoms:
        raise HTTPException(status_code=500, detail="Machine Learning model or dataset not found.")
    
    # The frontend form splits text into an array of words/short phrases.
    # Join them back into a single sentence so our Substring NLP matcher works properly.
    user_sentence = " ".join([str(s) for s in input_data.symptoms])
    
    matched_feature_indices = extract_symptoms_nlp(user_sentence)
    
    # If the user's string didn't match any symptoms at all
    if not matched_feature_indices:
        return {"disease": "Unknown", "risk": "Please provide more specific medical symptoms."}
        
    # Generate 132-dimension vector
    vector = np.zeros(len(trained_symptoms))
    for idx in matched_feature_indices:
        vector[idx] = 1
            
    # Model prediction expects 2D array
    prediction = model.predict([vector])[0]
    
    # Compute Risk Level
    risk = get_risk_level(prediction)
    
    return {"disease": str(prediction), "risk": risk}

@app.get("/")
def read_root():
    return {"message": "AI Healthcare Assistant API is running!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
