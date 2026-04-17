import { useState } from 'react';
import { useSalaryPrediction } from '../../hooks/useSalaryPrediction';
import FormInput from './FormInput';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import { validateForm, hasErrors } from '../../services/validation';
import { GENDER_OPTIONS, CITY_OPTIONS, DEPARTMENT_OPTIONS, EDUCATION_OPTIONS, PERFORMANCE_OPTIONS } from '../../constants/formOptions';


const SalaryForm = () => {
  const [formData, setFormData] = useState({
    age: '56',
    gender: 'Male',
    city: 'Nairobi',
    department: 'Finance',
    education_level: 'High School',
    years_experience: '3',
    performance_score: '3',
    year_hired: '2005'
  });
  const [errors, setErrors] = useState({});
  const { loading, prediction, error, predict } = useSalaryPrediction();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm(formData);
    setErrors(formErrors);

    if (hasErrors(formErrors)) return;

    await predict(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-2xl mx-auto p-8">
      <div className="form-group">
        <FormInput
          label="Age *"
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          min="18"
          max="70"
          error={errors.age}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Gender"
          name="gender"
          type="select"
          value={formData.gender}
          onChange={handleChange}
          options={GENDER_OPTIONS}
        />
        <FormInput
          label="City"
          name="city"
          type="select"
          value={formData.city}
          onChange={handleChange}
          options={CITY_OPTIONS}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Department"
          name="department"
          type="select"
          value={formData.department}
          onChange={handleChange}
          options={DEPARTMENT_OPTIONS}
        />
        <FormInput
          label="Education Level"
          name="education_level"
          type="select"
          value={formData.education_level}
          onChange={handleChange}
          options={EDUCATION_OPTIONS}
        />
      </div>

      <div className="form-group">
        <FormInput
          label="Years Experience *"
          name="years_experience"
          type="number"
          value={formData.years_experience}
          onChange={handleChange}
          min="0"
          max="40"
          error={errors.years_experience}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Performance Score"
          name="performance_score"
          type="select"
          value={formData.performance_score}
          onChange={handleChange}
          options={PERFORMANCE_OPTIONS}
        />
        <FormInput
          label="Year Hired *"
          name="year_hired"
          type="number"
          value={formData.year_hired}
          onChange={handleChange}
          min="2000"
          max="2024"
          error={errors.year_hired}
          required
        />
      </div>

      <button 
        type="submit" 
        disabled={loading} 
        className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-6 px-12 rounded-3xl text-2xl font-black hover:-translate-y-2 hover:scale-[1.05] shadow-2xl hover:shadow-3xl disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center min-h-20 mx-auto w-full md:w-auto mt-4"
      >
        {loading ? <LoadingSpinner message="Analyzing data..." /> : '🚀 Predict Salary'}
      </button>

      {error && <ErrorAlert message={error} />}

      {prediction && (
      <div className="text-center p-12 bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 rounded-3xl text-white mt-12 shadow-2xl ring-4 ring-emerald-200/30 backdrop-blur-sm animate-bounce">
          <h3 className="text-3xl md:text-4xl font-bold mb-6 drop-shadow-lg">🎉 Predicted Annual Salary:</h3>
          <div className="text-7xl md:text-8xl lg:text-9xl font-black drop-shadow-2xl tracking-tight">
            ${Math.round(prediction).toLocaleString()}
          </div>
        </div>
      )}
    </form>
  );
};

export default SalaryForm;

