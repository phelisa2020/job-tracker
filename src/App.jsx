import { useState, useEffect } from "react";
import "./App.css";

const STATUSES = ["Applied", "Interview", "Assessment", "Offer", "Rejected", "No response"];

function loadApps() {
  try {
    return JSON.parse(localStorage.getItem("apps")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [apps, setApps] = useState(loadApps);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  useEffect(() => {
    localStorage.setItem("apps", JSON.stringify(apps));
  }, [apps]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addApp = () => {
    if (!form.company.trim() || !form.role.trim()) return;
    setApps([{ ...form, id: Date.now() }, ...apps]);
    setForm({ ...form, company: "", role: "", notes: "" });
  };

  const updateStatus = (id, status) =>
    setApps(apps.map((a) => (a.id === id ? { ...a, status } : a)));

  const removeApp = (id) => setApps(apps.filter((a) => a.id !== id));

  const shown = apps.filter((a) => filter === "All" || a.status === filter);

  return (
    <div className="app">
      <h1>Job Application Tracker</h1>

      <div className="card">
        <div className="row">
          <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
          <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
        </div>
        <div className="row">
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </div>
        <input name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
        <button className="primary" onClick={addApp}>Add application</button>
      </div>

      <div className="chips">
        {["All", ...STATUSES].map((s) => (
          <button key={s} className={filter === s ? "chip on" : "chip"} onClick={() => setFilter(s)}>
            {s} {s === "All" ? apps.length : apps.filter((a) => a.status === s).length}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="empty">No applications yet.</p>}

      {shown.map((a) => (
        <div className="card" key={a.id}>
          <h3>{a.company}</h3>
          <p>{a.role} · {a.date}{a.notes ? ` · ${a.notes}` : ""}</p>
          <div className="row">
            <select value={a.status} onChange={(e) => updateStatus(a.id, e.target.value)}>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button onClick={() => removeApp(a.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
