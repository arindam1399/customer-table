import React, { useEffect, useState } from "react";
import CustomerTable from "./components/CustomerTable.jsx";
import { generateCustomersInBatches } from "./utils/dataGenerator.js";
import "bootstrap/dist/css/bootstrap.min.css";

const TOTAL_ROWS = 1_000_000;

export default function App() {
  const [rows, setRows] = useState([]);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const cancel = generateCustomersInBatches({
      total: TOTAL_ROWS,
      batchSize: 20000,
      onChunk: (chunk, done, total) => {
        setRows((prev) => [...prev, ...chunk]);
        setProgress(Math.round((done / total) * 100));
      },
      onDone: () => setReady(true)
    });
    return cancel;
  }, []);

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 p-3">
      <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
        <h3 className="fw-bold text-primary">CRM Lite</h3>
        <span className="text-secondary small">
          React + Vite · Virtualized Table
        </span>
      </div>

      {!ready && (
        <div className="mb-3">
          <div className="progress" style={{ height: "8px" }}>
            <div
              className="progress-bar progress-bar-striped progress-bar-animated bg-success"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <small className="text-secondary">
            Generating {progress}% of {TOTAL_ROWS.toLocaleString()} records…
          </small>
        </div>
      )}

      <CustomerTable rows={rows} />
    </div>
  );
}
