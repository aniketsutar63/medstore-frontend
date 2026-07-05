import { useState } from "react";
import Modal from "./Modal";

const CATEGORY_OPTIONS = ["Tablet", "Capsule", "Syrup", "Injection", "Ointment", "Drops", "Other"];

const emptyForm = {
  name: "",
  batchNumber: "",
  price: "",
  quantity: "",
  expiryDate: "",
  category: "",
  companyId: "",
};

export default function MedicineFormModal({ medicine, companies, onClose, onSubmit }) {
  const isEdit = Boolean(medicine);
  const [form, setForm] = useState(() =>
    medicine
      ? {
          name: medicine.name || "",
          batchNumber: medicine.batchNumber || "",
          price: medicine.price ?? "",
          quantity: medicine.quantity ?? "",
          expiryDate: medicine.expiryDate || "",
          category: medicine.category || "",
          companyId: medicine.company?.id ?? "",
        }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.batchNumber.trim()) e.batchNumber = "Batch number is required.";
    if (form.price === "" || Number(form.price) < 0) e.price = "Enter a valid price.";
    if (form.quantity === "" || Number(form.quantity) < 0) e.quantity = "Enter a valid quantity.";
    if (!form.expiryDate) e.expiryDate = "Expiry date is required.";
    if (!form.companyId) e.companyId = "Choose a supplier.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        batchNumber: form.batchNumber.trim(),
        price: Number(form.price),
        quantity: Number(form.quantity),
        expiryDate: form.expiryDate,
        category: form.category || null,
        company: { id: Number(form.companyId) },
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={isEdit ? "Edit medicine" : "Add medicine"}
      subtitle={isEdit ? `Updating ${medicine.name}` : "Add a new item to the formulary"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="med-name">Medicine name</label>
          <input
            id="med-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Amoxicillin 500mg"
            autoFocus
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="med-batch">Batch number</label>
            <input
              id="med-batch"
              value={form.batchNumber}
              onChange={(e) => update("batchNumber", e.target.value)}
              placeholder="e.g. BX-2291"
            />
            {errors.batchNumber && <span className="field-error">{errors.batchNumber}</span>}
          </div>
          <div className="field">
            <label htmlFor="med-category">Category</label>
            <input
              id="med-category"
              list="category-options"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              placeholder="e.g. Tablet"
            />
            <datalist id="category-options">
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="med-price">Price (₹)</label>
            <input
              id="med-price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="0.00"
            />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>
          <div className="field">
            <label htmlFor="med-quantity">Quantity in stock</label>
            <input
              id="med-quantity"
              type="number"
              min="0"
              value={form.quantity}
              onChange={(e) => update("quantity", e.target.value)}
              placeholder="0"
            />
            {errors.quantity && <span className="field-error">{errors.quantity}</span>}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="med-expiry">Expiry date</label>
            <input
              id="med-expiry"
              type="date"
              value={form.expiryDate}
              onChange={(e) => update("expiryDate", e.target.value)}
            />
            {errors.expiryDate && <span className="field-error">{errors.expiryDate}</span>}
          </div>
          <div className="field">
            <label htmlFor="med-company">Supplier</label>
            <select id="med-company" value={form.companyId} onChange={(e) => update("companyId", e.target.value)}>
              <option value="">Choose a company…</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.companyId && <span className="field-error">{errors.companyId}</span>}
            {companies.length === 0 && (
              <span className="field-hint">No suppliers yet — add one from the Suppliers page first.</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save changes" : "Add medicine"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
