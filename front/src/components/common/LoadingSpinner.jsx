import './LoadingSpinner.css';

const LoadingSpinner = ({ message = 'Predicting salary...' }) => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <span>{message}</span>
    </div>
  );
};

export default LoadingSpinner;

