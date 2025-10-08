import React, { useState } from "react";
import "./App.css";

export default function LoanEligibilityChecker() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [existingEMI, setExistingEMI] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("");

  const handleCheckEligibility = () => {
    if (!name || !age || !salary || !existingEMI || !loanAmount) {
      setResult("⚠️ Please fill all the fields properly!");
      setColor("red");
      return;
    }

    const ageNum = parseInt(age);
    const salaryNum = parseFloat(salary);
    const existingNum = parseFloat(existingEMI);
    const loanNum = parseFloat(loanAmount);

    if (ageNum < 21 || ageNum > 60) {
      setResult("❌ Not Eligible: Age must be between 21 and 60.");
      setColor("red");
      return;
    }

    if (loanNum > 10 * salaryNum) {
      setResult("❌ Not Eligible: Loan amount exceeds 10× monthly salary.");
      setColor("red");
      return;
    }

    const proposedEMI = loanNum * 0.02; // 2% assumed EMI
    const DTI = ((existingNum + proposedEMI) / salaryNum) * 100;

    if (DTI > 60) {
      setResult(`❌ Not Eligible: DTI (${DTI.toFixed(2)}%) exceeds 60%.`);
      setColor("red");
    } else {
      setResult(`✅ Eligible! DTI = ${DTI.toFixed(2)}%. You can apply for the loan.`);
      setColor("green");
    }
  };

  const handleReset = () => {
    setName("");
    setAge("");
    setSalary("");
    setExistingEMI("");
    setLoanAmount("");
    setResult("");
  };

  return (
    <div className="loan-app">
      <div className="loan-card card">
        <h1>Loan Eligibility Checker</h1>

        <div className="input-box mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-box mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="input-box mb-3">
          <label className="form-label">Monthly Salary (₹)</label>
          <input
            type="number"
            className="form-control"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <div className="input-box mb-3">
          <label className="form-label">Existing EMI / Debts (₹)</label>
          <input
            type="number"
            className="form-control"
            value={existingEMI}
            onChange={(e) => setExistingEMI(e.target.value)}
          />
        </div>

        <div className="input-box mb-3">
          <label className="form-label">Loan Amount Requested (₹)</label>
          <input
            type="number"
            className="form-control"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />
        </div>

        <div className="d-grid gap-2">
          <button className="btn btn-primary evaluate-btn" onClick={handleCheckEligibility}>
            Check Loan Eligibility
          </button>
          <button className="btn btn-secondary reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>

        {result && (
          <div className="result-box mt-3" style={{ color: color }}>
            {result}
          </div>
        )}
      </div>
    </div>
  );
}
