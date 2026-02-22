// src/tasks/Task2/BudgetTracker.tsx
import React, { useReducer, useState } from "react";

export interface IncomeEntry { id: number; description: string; amount: number; currency: string; }
export interface ExpenseEntry { id: number; description: string; amount: number; currency: string; }
export interface CurrencyRates { [currency: string]: number; }

type State = { incomes: IncomeEntry[]; expenses: ExpenseEntry[]; };
type Action =
  | { type: "addIncome"; payload: IncomeEntry }
  | { type: "addExpense"; payload: ExpenseEntry };

export const budgetReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "addIncome": return { ...state, incomes: [...state.incomes, action.payload] };
    case "addExpense":
      const totalIncome = state.incomes.reduce((sum, i) => sum + i.amount, 0);
      const totalExpense = state.expenses.reduce((sum, e) => sum + e.amount, 0);
      if (totalExpense + action.payload.amount > totalIncome) {
        alert("Insufficient balance!"); return state;
      }
      return { ...state, expenses: [...state.expenses, action.payload] };
    default: return state;
  }
};

interface Props { rates: CurrencyRates; baseCurrency: string; }
let nextId = 1;

const BudgetTracker: React.FC<Props> = ({ rates, baseCurrency }) => {
  const [state, dispatch] = useReducer(budgetReducer, { incomes: [], expenses: [] });
  const [desc, setDesc] = useState(""); const [amount, setAmount] = useState<number>(0);
  const [currency, setCurrency] = useState(baseCurrency);
  const [type, setType] = useState<"income"|"expense">("income");

  const handleAdd = () => {
    if(type==="income") dispatch({ type:"addIncome", payload:{id:nextId++, description:desc, amount, currency} });
    else dispatch({ type:"addExpense", payload:{id:nextId++, description:desc, amount, currency} });
    setDesc(""); setAmount(0); setCurrency(baseCurrency);
  };

  const convert = (amt:number, from:string)=> amt*(rates[from]/rates[baseCurrency]);
  const totalIncome = state.incomes.reduce((s,i)=>s+convert(i.amount,i.currency),0);
  const totalExpense = state.expenses.reduce((s,e)=>s+convert(e.amount,e.currency),0);
  const net = totalIncome - totalExpense;

  return (
    <div>
      <h3>Budget Tracker ({baseCurrency})</h3>
      <input placeholder="Desc" value={desc} onChange={e=>setDesc(e.target.value)}/>
      <input type="number" placeholder="Amount" value={amount} onChange={e=>setAmount(Number(e.target.value))}/>
      <select value={currency} onChange={e=>setCurrency(e.target.value)}>{Object.keys(rates).map(c=><option key={c}>{c}</option>)}</select>
      <select value={type} onChange={e=>setType(e.target.value as "income"|"expense")}><option value="income">Income</option><option value="expense">Expense</option></select>
      <button onClick={handleAdd}>Add</button>
      <p>Total Income: {totalIncome.toFixed(2)}</p>
      <p>Total Expense: {totalExpense.toFixed(2)}</p>
      <p>Net: {net.toFixed(2)}</p>
      <ul>
        {state.incomes.map(i=><li key={i.id}>Income: {i.description} — {i.amount} {i.currency}</li>)}
        {state.expenses.map(e=><li key={e.id}>Expense: {e.description} — {e.amount} {e.currency}</li>)}
      </ul>
    </div>
  );
};

export default BudgetTracker;