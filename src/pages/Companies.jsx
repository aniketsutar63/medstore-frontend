import { useCallback, useEffect, useMemo, useState } from "react";
import { companiesApi } from "../api/companies";
import { medicinesApi } from "../api/medicines";
import { useToast } from "../context/ToastContext";
import CompanyFormModal from "../components/CompanyFormModal";
import "../components/ui.css";

export default function Companies() {
  const toast = useToast();
  const [companies, setCompanies] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  const loadAll = useCallback(() => {
    setLoading(true);
    return Promise.all([companiesApi.getAll(), medicinesApi.getAll()])
      .then(([comps, meds]) => {
        setCompanies(comps);
        setMedicines(meds);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function runSearch(ev) {
    ev?.preventDefault();
    const name = query.trim();
    setLoading(true);
    try {
      const results = name ? await companiesApi.searchByName(name) : await companiesApi.getAll();
      setCompanies(results);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleFormSubmit(payload) {
    try {
      await companiesApi.create(payload);
      toast.success(`${payload.name} added to your suppliers.`);
      setFormOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  }

  const medicineCountByCompany = useMemo(() => {
    const counts = {};
    for (const m of medicines) {
      const id = m.company?.id;
      if (id != null) counts[id] = (counts[id] || 0) + 1;
    }
    return counts;
  }, [medicines]);

  return (
    <div>
      <div className="page-header">
        <form className="search-bar" onSubmit={runSearch}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search suppliers by name…"
          />
        </form>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span className="pill-count">{companies.length} suppliers</span>
          <button className="btn btn--primary" onClick={() => setFormOpen(true)}>
            + Add supplier
          </button>
        </div>
      </div>

      {error && <div className="banner">Couldn't reach the backend — {error}</div>}

      <div className="card">
        {loading ? (
          <div className="state-block">
            <div className="spinner" />
            <p>Loading suppliers…</p>
          </div>
        ) : companies.length === 0 ? (
          <div className="state-block">
            <h4>{query ? "No matches" : "No suppliers yet"}</h4>
            <p>
              {query
                ? `Nothing found for "${query}". Try a different name.`
                : "Add the companies you source medicines from — you'll need at least one before adding medicines."}
            </p>
            {!query && (
              <button className="btn btn--primary" onClick={() => setFormOpen(true)} style={{ marginTop: 6 }}>
                + Add supplier
              </button>
            )}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Company ID</th>
                  <th>Medicines supplied</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((c) => (
                  <tr key={c.id}>
                    <td className="cell-name">{c.name}</td>
                    <td className="mono">#{c.id}</td>
                    <td className="mono">{medicineCountByCompany[c.id] || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formOpen && <CompanyFormModal onClose={() => setFormOpen(false)} onSubmit={handleFormSubmit} />}
    </div>
  );
}
