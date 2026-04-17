import './ErrorAlert.css';

const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="error-alert">
      <span className="error-icon">⚠️</span>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="close-btn">×</button>
      )}
    </div>
  );
};

export default ErrorAlert;

