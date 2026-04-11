const FASTAPI_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function checkSymptoms(symptoms) {
    try {
        const response = await fetch(`${FASTAPI_BASE_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ symptoms }),
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        return data; 
        // Expected format: { disease: string, risk: string }
    } catch (error) {
        console.error('Error fetching prediction:', error);
        throw error;
    }
}
