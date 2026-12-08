import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const handleCalculate = () => {
    const amount = Number(loanAmount);
    const annualRate = Number(interestRate);
    const months = Number(loanTenure);

    if (
      !loanAmount.trim() ||
      !interestRate.trim() ||
      !loanTenure.trim() ||
      !Number.isFinite(amount) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(months) ||
      amount <= 0 ||
      annualRate < 0 ||
      months <= 0 ||
      !Number.isInteger(months)
    ) {
      setResult(null);
      setError("Please enter valid loan details.");
      return;
    }

    const rate = annualRate / 1200;

    const emi = rate === 0
      ? amount / months
      : (amount * rate * Math.pow(1 + rate, months)) /
        (Math.pow(1 + rate, months) - 1);

    const totalPayment = emi * months;

    setResult({
      emi,
      totalPayment,
      totalInterest: totalPayment - amount,
      amount,
    });

    setError("");
  };

  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setResult(null);
    setError("");
  };

  return (
    <div className="app">
      <main className="container">
        <h1 className="page-title">EMI Calculator</h1>

        <section className="calculator">
          <div className="input-section">
            <h2>Loan Details</h2>

            <div className="form-group">
              <label htmlFor="loanAmount">Loan Amount (₹)</label>
              <input
                id="loanAmount"
                type="number"
                min="1"
                value={loanAmount}
                onChange={handleChange(setLoanAmount)}
                placeholder="Enter loan amount"
              />
            </div>

            <div className="form-group">
              <label htmlFor="interestRate">
                Interest Rate (% per annum)
              </label>
              <input
                id="interestRate"
                type="number"
                min="0"
                step="0.1"
                value={interestRate}
                onChange={handleChange(setInterestRate)}
                placeholder="Enter interest rate"
              />
            </div>

            <div className="form-group">
              <label htmlFor="loanTenure">Loan Tenure (Months)</label>
              <input
                id="loanTenure"
                type="number"
                min="1"
                step="1"
                value={loanTenure}
                onChange={handleChange(setLoanTenure)}
                placeholder="Enter tenure in months"
              />
            </div>

            <button className="calculate-btn" onClick={handleCalculate}>
              Calculate EMI
            </button>

            {error && <p className="error-message">{error}</p>}
          </div>

          <div className="result-section">
            <div className="result-heading">
              <p>YOUR MONTHLY EMI</p>
              <h2>{result ? formatCurrency(result.emi) : "—"}</h2>
            </div>

            <div className="result-details">
              <div className="result-row">
                <span>Principal Amount</span>
                <strong>
                  {result ? formatCurrency(result.amount) : "—"}
                </strong>
              </div>

              <div className="result-row">
                <span>Total Interest</span>
                <strong>
                  {result ? formatCurrency(result.totalInterest) : "—"}
                </strong>
              </div>

              <div className="result-row total-row">
                <span>Total Payment</span>
                <strong>
                  {result ? formatCurrency(result.totalPayment) : "—"}
                </strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
