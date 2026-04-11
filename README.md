# AI-Based Rural Healthcare Assistance System

A full-stack system designed to help rural communities access basic healthcare guidance using AI. It provides an intelligent symptom checker, risk classification, disease prediction, and guides for teleconsultation or emergency actions.

## Technology Stack

- **Frontend:** Next.js (App Router), Tailwind CSS
- **Backend:** FastAPI (Python), Scikit-learn Random Forest Classifier
- **Database / Auth:** Supabase (PostgreSQL)

---

## 🚀 Setup Instructions

### 1. Supabase (Database & Auth)
1. Go to your Supabase project.
2. Open the SQL Editor and paste the contents of `supabase_schema.sql` at the root of this project.
3. Run the script to initialize tables and insert starter educational content.
4. Copy your Supabase URL and Anon Key.
5. Create a `.env.local` file in the `frontend` folder:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

### 2. FastAPI Backend
1. Open a terminal and navigate to the `backend` folder.
2. Form a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```
3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Generate mock data and train the AI Model (Random Forest):
   ```bash
   python model_trainer.py
   ```
5. Start the FastAPI server (it will run on http://localhost:8000):
   ```bash
   uvicorn main:app --reload
   ```

### 3. Next.js Frontend
1. Open a new terminal and navigate to the `frontend` directory.
2. Install dependencies (if you haven't already):
   ```bash
   npm install @supabase/supabase-js
   ```
   *(Note: Core Next.js UI libraries like tailwindcss and react were installed during scaffolding)*
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📌 Usage

- Register an account using the frontend.
- Go to the **Symptom Checker** and describe symptoms.
- View AI-based guidance (Home Remedy, Consult, or Emergency).
- Explore nearest Medical facilities through the Maps placeholder on the Emergency panel.
