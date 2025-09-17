import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const ChartData = () => {
  const initialData = [
    { name: "Page A", uv: 4000, pv: 2400, amt: 2400 },
    { name: "Page B", uv: 3000, pv: 1398, amt: 2210 },
    { name: "Page C", uv: 2000, pv: 9800, amt: 2290 },
    { name: "Page D", uv: 2780, pv: 3908, amt: 2000 },
    { name: "Page E", uv: 1890, pv: 4800, amt: 2181 },  
    { name: "Page F", uv: 2390, pv: 3800, amt: 2500 },
    { name: "Page G", uv: 3490, pv: 4300, amt: 2100 },
  ];

  const [baseData] = useState(initialData);
  const [form, setForm] = useState({ name: '', uv: '', pv: '', amt: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update the form state
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Create a combined data array with form as the last row
  const liveData = [...baseData, {
    name: form.name || 'Live',
    uv: parseInt(form.uv) || 0,
    pv: parseInt(form.pv) || 0,
    amt: parseInt(form.amt) || 0
  }];

  return (
    <div>
      <h2>Live-Updating Area Chart</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          name="uv"
          type="number"
          value={form.uv}
          onChange={handleChange}
          placeholder="UV"
        />
        <input
          name="pv"
          type="number"
          value={form.pv}
          onChange={handleChange}
          placeholder="PV"
        />
        <input
          name="amt"
          type="number"
          value={form.amt}
          onChange={handleChange}
          placeholder="AMT"
        />
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <AreaChart
          data={liveData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stroke="#82ca9d" fill="#82ca9d" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartData;
