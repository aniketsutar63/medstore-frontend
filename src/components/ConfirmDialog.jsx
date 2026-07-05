import Modal from "./Modal";

export default function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onCancel, busy }) {
  return (
    <Modal title={title} onClose={onCancel} width={420}>
      <p style={{ color: "var(--ink-600)", fontSize: 14.5, lineHeight: 1.6 }}>{message}</p>
      <div className="form-actions">
        <button className="btn btn--ghost" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button className="btn btn--danger" onClick={onConfirm} disabled={busy} style={{ background: "var(--clay-600)", color: "#fff", borderColor: "var(--clay-600)" }}>
          {busy ? "Deleting…" : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
