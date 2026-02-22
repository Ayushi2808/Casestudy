import React from "react";
import Budget from "./Budget";

const Task2: React.FC = () => {
  const rates = { USD: 1, EUR: 0.9, INR: 82 }; // example rates
  return (
    <div>
      <h2>Task 2: Budget Tracker</h2>
      <Budget rates={rates} baseCurrency="USD" />
    </div>
  );
};

export default Task2;