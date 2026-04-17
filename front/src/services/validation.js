export const validateForm = (formData) => {
  const errors = {};

  if (!formData.age || isNaN(formData.age) || formData.age < 18 || formData.age > 70) {
    errors.age = 'Age must be between 18 and 70';
  }

  if (!formData.years_experience || isNaN(formData.years_experience) || formData.years_experience < 0 || formData.years_experience > 40) {
    errors.years_experience = 'Years of experience must be between 0 and 40';
  }

  if (!formData.year_hired || isNaN(formData.year_hired) || formData.year_hired < 2000 || formData.year_hired > 2024) {
    errors.year_hired = 'Year hired must be between 2000 and 2024';
  }

  return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;

