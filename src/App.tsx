import { useState } from "react";
import styled from "styled-components";
import icon from "./assets/icon.png";

export default function App() {
  const [minutes, setMinutes] = useState("");
  const [rate, setRate] = useState("");
  const [result, setResult] = useState<null | {
    hours: number;
    mins: number;
    pay: number;
  }>(null);

  const computePay = () => {
    const totalMinutes = parseInt(minutes);
    const hourlyRate = parseFloat(rate);

    if (isNaN(totalMinutes) || isNaN(hourlyRate)) return;

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const pay = (totalMinutes / 60) * hourlyRate;

    setResult({ hours, mins, pay });
  };

  const clearAll = () => {
    setMinutes("");
    setRate("");
    setResult(null);
  };

  return (
    <Container>
      <div className="card">
        <div className="header">
          <img src={icon} alt="Logo" />
          <h1>Western Distribution</h1>
        </div>

        <div className="field">
          <label>Total Minutes Worked</label>
          <input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Hourly Pay Rate</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="buttons">
          <button className="primary" onClick={computePay}>
            Weekly Pay
          </button>
          <button className="secondary" onClick={clearAll}>
            Clear
          </button>
          <button className="danger" onClick={() => window.close()}>
            Exit
          </button>
        </div>

        {result && (
          <div className="result">
            <p>
              <b>Hours Worked:</b> {result.hours} hrs {result.mins} mins
            </p>
            <p>
              <b>Weekly Pay:</b>{" "}
              {result.pay.toLocaleString("en-US", {
                style: "currency",
                currency: "PHP",
              })}
            </p>
          </div>
        )}
      </div>
      <span className="creator">
        Made by: Dondomie Dungca, a student from Lyceum of the Philippines
        University - Batangas
      </span>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  background: #f3f4f6;

  .creator {
    margin-top: 1rem;
    font-size: 12px;
  }

  .card {
    background: #fff;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    width: 380px;
  }

  .header {
    text-align: center;
    margin-bottom: 1.5rem;

    img {
      height: 40px;
    }
  }

  .header h1 {
    font-size: 20px;
    margin: 0.5rem 0;
    color: #404040;
  }

  .header p {
    color: #6b7280;
    margin: 0;
  }

  .field {
    margin-bottom: 1rem;
  }

  .field label {
    display: block;
    margin-bottom: 0.3rem;
    font-weight: 500;
    color: #374151;
  }

  .field input {
    width: 100%;
    padding: 0.6rem;
    border: 1px solid #404040;
    border-radius: 6px;
    font-size: 14px;
  }

  .field input:focus {
    border-color: #007bff;
    outline: none;
  }

  .buttons {
    display: flex;
    gap: 0.6rem;
    margin: 1rem 0;
  }

  .buttons button {
    flex: 1;
    padding: 0.6rem;
    border: none;
    border-radius: 6px;
    color: #fff;
    cursor: pointer;
    font-weight: 500;
    transition: opacity 0.2s;
  }

  .buttons button:hover {
    opacity: 0.9;
  }

  .primary {
    background: #3f8aeb;
  }
  .secondary {
    background: #6b7280;
  }
  .danger {
    background: #d94545;
  }

  .result {
    background: #f9fafb;
    padding: 0.8rem;
    border-radius: 6px;
    margin-top: 1rem;
    font-size: 14px;
    color: #111827;
  }
`;
