import { useEffect, useState } from "react";
import { Row, Col, Card, Spinner, Alert } from "react-bootstrap";
import { getInsights } from "../api/campaigns";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInsights()
      .then((res) => setData(res.insights))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  if (error)
    return <Alert variant="danger">{error}</Alert>;

  return (
    <div className="mt-4">
      <h2 className="mb-4">Campaign Overview</h2>

      <Row className="g-3">
        <StatCard title="Total Campaigns" value={data.total_campaigns} />
        <StatCard title="Active" value={data.active_campaigns} bg="success" />
        <StatCard title="Paused" value={data.paused_campaigns} bg="warning" />
        <StatCard title="Completed" value={data.completed_campaigns} bg="secondary" />
        <StatCard title="Impressions" value={data.total_impressions.toLocaleString()} />
        <StatCard title="Clicks" value={data.total_clicks.toLocaleString()} />
        <StatCard title="Conversions" value={data.total_conversions.toLocaleString()} />
        <StatCard title="Spend" value={`$${data.total_spend.toFixed(2)}`} />
        <StatCard title="Avg CTR" value={`${data.avg_ctr}%`} />
        <StatCard title="Avg CPC" value={`$${data.avg_cpc}`} />
        <StatCard title="Avg Conversion Rate" value={`$${data.avg_conversion_rate}`} />
      </Row>
    </div>
  );
}

function StatCard({ title, value, bg = "primary" }) {
  return (
    <Col md={3} sm={6}>
      <Card className="shadow-sm">
        <Card.Body>
          <div className="text-muted small">{title}</div>
          <h4 className={`text-${bg} mt-1`}>{value}</h4>
        </Card.Body>
      </Card>
    </Col>
  );
}
