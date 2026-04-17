import { formatCurrency } from '../../utils/formatters';
import './SalaryResult.css';

const SalaryResult = ({ salary }) => {
  if (!salary) return null;

  return (
    <div className="salary-result">
      <div className="result-icon">💰</div>
      <h2 className="result-title">Predicted Salary</h2>
      <div className="result-value">{formatCurrency(salary)}</div>
      <p className="result-subtitle">Annual salary based on Linear Regression model</p>
    </div>
  );
};

export default SalaryResult;

