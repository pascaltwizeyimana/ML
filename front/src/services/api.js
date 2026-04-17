const API_BASE = 'http://localhost:5000';

export const predictSalary = async (formData) => {
  const response = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error('Prediction API failed. Ensure backend is running.');
  }

  return response.json();
};

