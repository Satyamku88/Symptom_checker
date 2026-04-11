import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
import pickle
import os

def train_real_model():
    print("Loading actual testing and training datasets...")
    train_df = pd.read_csv('Training.csv')
    test_df = pd.read_csv('Testing.csv')

    print("Training shape:", train_df.shape)
    print("Testing shape:", test_df.shape)

    X_train = train_df.drop('prognosis', axis=1)
    y_train = train_df['prognosis']

    X_test = test_df.drop('prognosis', axis=1)
    y_test = test_df['prognosis']

    print("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    print("Model training completed!")

    # Evaluation Predictions
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)

    # 1. Classification Report (TEXT)
    print("\n==================================")
    print("Classification Report:")
    print("==================================")
    print(classification_report(y_test, predictions))

    # 2. Accuracy Display
    print("==================================")
    print(f"Model Accuracy: {accuracy * 100:.2f}%")
    print("==================================")

    # 3. Train-Test Check (Important for Viva/Overfitting)
    print("Training Accuracy:", model.score(X_train, y_train))
    print("Testing Accuracy:", model.score(X_test, y_test))

    # Save output Model
    print("\nSaving model to symptom_model.pkl...")
    with open("symptom_model.pkl", "wb") as file:
        pickle.dump(model, file)
    print("Model saved as symptom_model.pkl")

    # 4. Confusion Matrix (GRAPH)
    cm = confusion_matrix(y_test, predictions)
    plt.figure(figsize=(10, 7))
    sns.heatmap(cm, annot=True, fmt="d", cmap="Blues")
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.title("Confusion Matrix")
    print("Displaying Confusion Matrix Graph...")
    plt.show()

    # 5. Feature Importance Graph
    feature_importance = model.feature_importances_
    features_df = pd.DataFrame({
        'Feature': X_train.columns,
        'Importance': feature_importance
    })
    
    features_df = features_df.sort_values(by='Importance', ascending=False).head(10)

    plt.figure(figsize=(10,6))
    sns.barplot(x='Importance', y='Feature', data=features_df)
    plt.title("Top Important Symptoms")
    print("Displaying Top Important Symptoms Graph...")
    plt.show()

if __name__ == "__main__":
    train_real_model()
