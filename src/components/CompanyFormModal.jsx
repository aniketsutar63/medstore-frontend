import { useState } from "react";
import Modal from "./Modal";

export default function CompanyFormModal({ onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!name.trim()) {
      setError("Supplier name is required.");
      return;
    }
    setSaving(true);
    try {
      await onSubmit({ name: name.trim() });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Add supplier" subtitle="Register a new company you source medicines from" onClose={onClose} width={420}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="company-name">Company name</label>
          <input
            id="company-name"
            value={name}
            autoFocus
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="e.g. Cipla Ltd."
          />
          {error && <span className="field-error">{error}</span>}
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving…" : "Add supplier"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
