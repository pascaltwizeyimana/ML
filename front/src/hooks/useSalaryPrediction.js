import { useState } from 'react';

const mockPredictSalary = (formData) => {
  // Mock linear prediction: base + age*250 + exp*2200 + perf*3500 + adjustments
  const base = 35000;
  const ageSalary = parseInt(formData.age) * 250;
  const expSalary = parseInt(formData.years_experience) * 2200;
  const perfScore = parseInt(formData.performance_score);
  const perfSalary = perfScore * 3500;
  const yearAdjust = (2024 - parseInt(formData.year_hired)) * 800;
  
  const deptMultipliers = { Sales: 1.1, Finance: 1.2, HR: 0.9, IT: 1.3, Marketing: 1.0 };
  const educMultipliers = { 'High School': 0.8, Bachelor: 1.0, Master: 1.3, PhD: 1.6 };
  
  const total = Math.round(
    (base + ageSalary + expSalary + perfSalary + yearAdjust) *
    (deptMultipliers[formData.department] || 1) *
    (educMultipliers[formData.education_level] || 1)
  );
  
  return { predicted_salary: total };
};

export const useSalaryPrediction = () => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState('');

  const predict = async (formData) => {
    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1200));
      const result = mockPredictSalary(formData);
      setPrediction(result.predicted_salary);
    } catch (err) {
      setError('Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return { loading, prediction, error, predict };
};

