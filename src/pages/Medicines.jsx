import { useCallback, useEffect, useMemo, useState } from "react";
import { medicinesApi } from "../api/medicines";
import { companiesApi } from "../api/companies";
import { useToast } from "../context/ToastContext";
import CapsuleStatus from "../components/CapsuleStatus";
import MedicineFormModal from "../components/MedicineFormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { getMedicineStatus, formatCurrency, formatDate } from "../utils/status";
import "../components/ui.css";

export default function Medicines() {
  const toast = useToast();
  const [medicines, setMedicines] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadAll = useCallback(() => {
    setLoading(true);
    return Promise.all([medicinesApi.getAll(), companiesApi.getAll()])
      .then(([meds, comps]) => {
        setMedicines(meds);
        setCompanies(comps);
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
      const results = name ? await medicinesApi.searchByName(name) : await medicinesApi.getAll();
      setMedicines(results);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setEditingMedicine(null);
    setFormOpen(true);
  }

  function openEditForm(medicine) {
    setEditingMedicine(medicine);
    setFormOpen(true);
  }

  async function handleFormSubmit(payload) {
    try {
      if (editingMedicine) {
        await medicinesApi.update(editingMedicine.id, payload);
        toast.success(`${payload.name} updated.`);
      } else {
        await medicinesApi.create(payload);
        toast.success(`${payload.name} added to the formulary.`);
      }
      setFormOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await medicinesApi.remove(deleteTarget.id);
      toast.success(`${deleteTarget.name} removed.`);
      setDeleteTarget(null);
      await loadAll();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  const rows = useMemo(
    () => medicines.map((m) => ({ ...m, status: getMedicineStatus(m) })),
    [medicines]
  );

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
            placeholder="Search medicines by name…"
          />
        </form>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span className="pill-count">{rows.length} items</span>
          <button className="btn btn--primary" onClick={openAddForm}>
            + Add medicine
          </button>
        </div>
      </div>

      {error && <div className="banner">Couldn't reach the backend — {error}</div>}

      <div className="card">
        {loading ? (
          <div className="state-block">
            <div className="spinner" />
            <p>Loading medicines…</p>
          </div>
        ) : rows.length === 0 ? (
          <div className="state-block">
            <h4>{query ? "No matches" : "The formulary is empty"}</h4>
            <p>
              {query
                ? `Nothing found for "${query}". Try a different name.`
                : "Add your first medicine to start tracking stock and expiry."}
            </p>
            {!query && (
              <button className="btn btn--primary" onClick={openAddForm} style={{ marginTop: 6 }}>
                + Add medicine
              </button>
            )}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Batch</th>
                  <th>Category</th>
                  <th>Supplier</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Expiry</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id}>
                    <td className="cell-name">{m.name}</td>
                    <td className="mono">{m.batchNumber}</td>
                    <td>{m.category || "—"}</td>
                    <td>{m.company?.name || "—"}</td>
                    <td className="mono">{formatCurrency(m.price)}</td>
                    <td className="mono">{m.quantity}</td>
                    <td className="mono">{formatDate(m.expiryDate)}</td>
                    <td>
                      <CapsuleStatus status={m.status} />
                    </td>
                    <td className="cell-actions">
                      <button className="icon-btn" aria-label={`Edit ${m.name}`} onClick={() => openEditForm(m)}>
                        <EditIcon />
                      </button>
                      <button
                        className="icon-btn icon-btn--danger"
                        aria-label={`Delete ${m.name}`}
                        onClick={() => setDeleteTarget(m)}
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formOpen && (
        <MedicineFormModal
          medicine={editingMedicine}
          companies={companies}
          onClose={() => setFormOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete medicine"
          message={`This removes "${deleteTarget.name}" (batch ${deleteTarget.batchNumber}) from the formulary. This can't be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          busy={deleting}
        />
      )}
    </div>
  );
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M9.5 1.5l3 3-7 7-3.5 0.5.5-3.5 7-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 4h10M5.5 4V2.5h3V4M3.5 4l.5 8.5h6l.5-8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
