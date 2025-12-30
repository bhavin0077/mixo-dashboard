export default function MetricCard({ label, value }) {
  return (
    <div className="card">
      <p className="label">{label}</p>
      <h2>{value}</h2>
    </div>
  );
}
