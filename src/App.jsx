import React, { useEffect, useState } from "react";
import ReactDom from "react-dom";
import "./App.css";

// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCur, setFromCur] = useState("EUR");
  const [toCur, setToCur] = useState("USD");
  const [converted, setConverted] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      async function convert() {
        setIsLoading(true);
        const res = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCur.toLowerCase()}.json`,
        );
        const data = await res.json();
        const result =
          data[fromCur.toLowerCase()][toCur.toLowerCase()] * amount;
        setConverted(result);
        setIsLoading(false);
      }
      convert();
    },
    [amount, fromCur, toCur],
  );

  return (
     <div className="app">                         
      <div className="converter-card">             
        <h1 className="title">💱 Currency Converter</h1>   
        <div className="input-group">             
          <label className="label">Amount</label> 
          <input
            className="input"                     
            type="text"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            disabled={isLoading}
          />
        </div>
        <div className="selects-group">           
          <div className="select-wrapper">        
            <label className="label">From</label> 
            <select
              className="select"                  
              value={fromCur}
              onChange={(e) => setFromCur(e.target.value)}
              disabled={isLoading}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="CAD">CAD</option>
              <option value="INR">INR</option>
            </select>
          </div>
          <span className="arrow">→</span>        
          <div className="select-wrapper">       
            <label className="label">To</label>   
            <select
              className="select"                 
              value={toCur}
              onChange={(e) => setToCur(e.target.value)}
              disabled={isLoading}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="CAD">CAD</option>
              <option value="INR">INR</option>
            </select>
          </div>
        </div>
        <div className="result">                 
          {isLoading ? (
            <p className="loading">Converting...</p>   
          ) : (
            <p className="result-text">           {/* new */}
              {amount} {fromCur} = <span className="result-amount">{converted}</span> {toCur}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}




