import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { medicinesApi } from "../api/medicines";
import { companiesApi } from "../api/companies";
import StatCard from "../components/StatCard";
import CapsuleStatus from "../components/CapsuleStatus";
import HeroIllustration from "../components/HeroIllustration";
import { getMedicineStatus, formatCurrency, formatDate } from "../utils/status";
import "../components/ui.css";
import "./Dashboard.css";

export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([medicinesApi.getAll(), companiesApi.getAll()])
      .then(([meds, comps]) => {
        if (cancelled) return;
        setMedicines(meds);
        setCompanies(comps);
        setError("");
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    let low = 0,
      expiring = 0,
      expired = 0,
      value = 0;
    for (const m of medicines) {
      const status = getMedicineStatus(m);
      if (status === "low") low++;
      if (status === "expiring") expiring++;
      if (status === "expired") expired++;
      value += (Number(m.price) || 0) * (Number(m.quantity) || 0);
    }
    return { low, expiring, expired, value, total: medicines.length };
  }, [medicines]);

  const attentionList = useMemo(() => {
    const rank = { expired: 0, expiring: 1, low: 2, ok: 3 };
    return [...medicines]
      .map((m) => ({ ...m, status: getMedicineStatus(m) }))
      .filter((m) => m.status !== "ok")
      .sort((a, b) => rank[a.status] - rank[b.status])
      .slice(0, 6);
  }, [medicines]);

  return (
    <div>
      <section className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">Formulary · Store overview</p>
          <h3 className="hero__title">Every bottle, capsule and box — accounted for.</h3>
          <p className="hero__text">
            Track stock levels, watch expiry dates before they become a problem, and keep supplier
            records straight, all from one ledger.
          </p>
          <div className="hero__actions">
            <Link to="/medicines" className="btn btn--primary">
              Add a medicine
            </Link>
            <Link to="/companies" className="btn btn--ghost" style={{ background: "rgba(255,255,255,0.9)" }}>
              Manage suppliers
            </Link>
          </div>
        </div>
        <div className="hero__art">
          <HeroIllustration />
        </div>
      </section>

      {error && <div className="banner">Couldn't reach the backend — {error}</div>}

      {loading ? (
        <div className="state-block">
          <div className="spinner" />
          <p>Loading your formulary…</p>
        </div>
      ) : (
        <>
          <div className="stat-grid">
            <StatCard label="Medicines on record" value={stats.total} hint={`${companies.length} suppliers`} />
            <StatCard label="Inventory value" value={formatCurrency(stats.value)} tone="pine" hint="Price × quantity, summed" />
            <StatCard label="Low stock" value={stats.low} tone="amber" hint="10 units or fewer" />
            <StatCard label="Expiring soon" value={stats.expiring} tone="amber" hint="Within 30 days" />
            <StatCard label="Expired" value={stats.expired} tone="clay" hint="Past expiry date" />
          </div>

          <div className="card attention-card">
            <div className="attention-card__header">
              <h4>Needs attention</h4>
              <Link to="/medicines" className="attention-card__link">
                View all medicines →
              </Link>
            </div>
            {attentionList.length === 0 ? (
              <div className="state-block" style={{ padding: "36px 24px" }}>
                <h4>All clear</h4>
                <p>Nothing is low, expiring, or expired right now.</p>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Medicine</th>
                      <th>Batch</th>
                      <th>Quantity</th>
                      <th>Expiry</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attentionList.map((m) => (
                      <tr key={m.id}>
                        <td className="cell-name">{m.name}</td>
                        <td className="mono">{m.batchNumber}</td>
                        <td className="mono">{m.quantity}</td>
                        <td className="mono">{formatDate(m.expiryDate)}</td>
                        <td>
                          <CapsuleStatus status={m.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
