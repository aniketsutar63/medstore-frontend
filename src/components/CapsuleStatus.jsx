import { STATUS_LABEL } from "../utils/status";
import "./CapsuleStatus.css";

// The signature visual motif of the app: every status reads as an actual
// two-tone capsule, the way a pharmacist would recognize it on a blister
// strip. Color pairing communicates severity at a glance.
const HALVES = {
  ok: ["#1c7c6c", "#2f9382"],
  low: ["#1c7c6c", "#e2a63b"],
  expiring: ["#e2a63b", "#c9862a"],
  expired: ["#c1502e", "#b8492b"],
};

export default function CapsuleStatus({ status }) {
  const [left, right] = HALVES[status] || HALVES.ok;
  return (
    <span className={`capsule-status capsule-status--${status}`}>
      <svg viewBox="0 0 28 14" width="28" height="14" aria-hidden="true">
        <rect x="0.5" y="0.5" width="27" height="13" rx="6.5" fill={right} />
        <path d="M7 0.5 H21 V13.5 H7 A6.5 6.5 0 0 1 7 0.5 Z" fill={left} />
        <rect x="0.5" y="0.5" width="27" height="13" rx="6.5" fill="none" stroke="rgba(11,59,54,0.15)" />
      </svg>
      <span>{STATUS_LABEL[status] || status}</span>
    </span>
  );
}
