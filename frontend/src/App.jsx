import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { time: '10:00', latency: 120, errors: 0 },
  { time: '10:05', latency: 132, errors: 2 },
  { time: '10:10', latency: 145, errors: 1 },
  { time: '10:15', latency: 180, errors: 3 },
  { time: '10:20', latency: 195, errors: 5 },
  { time: '10:25', latency: 150, errors: 1 },
  { time: '10:30', latency: 140, errors: 0 },
];

function App() {
  const [data, setData] = useState(mockData);

  // In production, this would fetch from our AWS API Gateway / Lambda endpoint
  // useEffect(() => {
  //   fetch('https://api.cloudpulse.net/metrics')
  //     .then(res => res.json())
  //     .then(setData);
  // }, []);

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>CLOUDPULSE</h1>
        <p>Serverless Full-Stack SaaS Monitoring Dashboard</p>
      </header>

      <div className="card-grid">
        <div className="card">
          <h3>Target Endpoints</h3>
          <div className="value">1,024</div>
        </div>
        <div className="card">
          <h3>Global Uptime</h3>
          <div className="value" style={{color: '#4ade80'}}>99.99%</div>
        </div>
        <div className="card">
          <h3>Avg API Latency</h3>
          <div className="value" style={{color: '#fcd34d'}}>168 ms</div>
        </div>
      </div>

      <div className="chart-container">
        <h3 style={{marginTop: 0, marginBottom: '1.5rem', color: '#f8fafc'}}>Real-Time Latency (ms)</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{backgroundColor: '#1e293b', border: '1px solid #334155'}} />
              <Line type="monotone" dataKey="latency" stroke="#38bdf8" strokeWidth={3} dot={{r: 4}} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;