// src/components/forms/FormInput.jsx
import PropTypes from 'prop-types';
import { useState } from 'react';

const FormInput = ({ 
  label, 
  name, 
  value, 
  onChange, 
  type = 'text', 
  options, 
  error, 
  required = false,
  placeholder = '',
  disabled = false,
  hint = '',
  min,
  max,
  step,
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const baseClasses = `
    w-full 
    p-4 
    text-base 
    border-2 
    rounded-xl 
    bg-white/90 
    focus:outline-none 
    transition-all 
    duration-300 
    ease-in-out
    ${!disabled && 'hover:shadow-md'}
    ${isFocused && !disabled && 'ring-2 ring-blue-200'}
  `;
  
  const stateClasses = error
    ? 'border-red-400 bg-red-50/80 focus:border-red-500 focus:ring-red-200'
    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-200 focus:shadow-lg focus:scale-[1.01] bg-white/80 hover:border-blue-300';
  
  const disabledClasses = disabled
    ? 'bg-gray-100 cursor-not-allowed opacity-60 border-gray-300'
    : '';

  const selectClasses = `
    appearance-none
    bg-no-repeat
    bg-right-4
    bg-[length:20px]
    cursor-pointer
    ${error ? 'bg-red-50' : 'bg-white'}
    pr-12
  `;

  const getSelectOptions = () => {
    if (!options) return null;
    return (
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`${baseClasses} ${selectClasses} ${stateClasses} ${disabledClasses}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
          backgroundPosition: 'right 1rem center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '1.25rem',
        }}
        {...props}
      >
        {placeholder && (
          <option value="" disabled className="text-gray-400">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            className="py-2"
          >
            {option.label}
          </option>
        ))}
      </select>
    );
  };

  const getNumberInput = () => (
    <div className="relative">
      <input
        id={name}
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`${baseClasses} ${stateClasses} ${disabledClasses} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none pr-12`}
        {...props}
      />
      {!disabled && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-0.5">
          <button
            type="button"
            onClick={() => {
              const currentValue = Number(value) || 0;
              const newValue = currentValue + 1;
              if (max === undefined || newValue <= max) {
                onChange({ target: { name, value: newValue } });
              }
            }}
            className="text-gray-400 hover:text-blue-500 transition-colors text-xs"
            disabled={disabled}
          >
            ▲
          </button>
          <button
            type="button"
            onClick={() => {
              const currentValue = Number(value) || 0;
              const newValue = currentValue - 1;
              if (min === undefined || newValue >= min) {
                onChange({ target: { name, value: newValue } });
              }
            }}
            className="text-gray-400 hover:text-blue-500 transition-colors text-xs"
            disabled={disabled}
          >
            ▼
          </button>
        </div>
      )}
    </div>
  );

  const getTextInput = () => (
    <input
      id={name}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className={`${baseClasses} ${stateClasses} ${disabledClasses}`}
      {...props}
    />
  );

  return (
    <div className="flex flex-col gap-2" style={{
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <label 
        htmlFor={name} 
        className={`
          font-semibold 
          text-gray-700 
          text-sm 
          flex 
          items-center 
          gap-2
          transition-colors
          duration-200
          ${error ? 'text-red-600' : isFocused ? 'text-blue-600' : 'text-gray-700'}
        `}
      >
        <span className="relative">
          {label}
          {required && (
            <span className="text-red-500 ml-1 text-lg inline-block" style={{
              animation: 'pulse 2s infinite'
            }}>*</span>
          )}
        </span>
        {required && (
          <span className="text-xs text-gray-400 font-normal ml-2">(Required)</span>
        )}
      </label>
      
      <div className="relative">
        {type === 'select' ? getSelectOptions() : type === 'number' ? getNumberInput() : getTextInput()}
        
        {!error && value && !disabled && value !== '' && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{
              animation: 'bounce 0.5s ease-out'
            }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      
      {error && (
        <div className="flex items-center gap-2" style={{
          animation: 'shake 0.3s ease-in-out'
        }}>
          <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-red-500 text-sm font-medium">{error}</span>
        </div>
      )}
      
      {hint && !error && (
        <div className="flex items-center gap-1 mt-1">
          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-gray-400 text-xs">{hint}</span>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
};

FormInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.oneOf(['text', 'number', 'select', 'email', 'password', 'tel', 'url']),
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  error: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  hint: PropTypes.string,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
};

FormInput.defaultProps = {
  type: 'text',
  required: false,
  placeholder: '',
  disabled: false,
  hint: '',
};

export default FormInput;