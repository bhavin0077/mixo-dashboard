import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getCampaignById,
  getCampaignInsights,
  getCampaignStreamUrl,
} from "../api/campaigns";
import { Card, Row, Col, Badge, Spinner } from "react-bootstrap";
import { useCampaignSSE } from "../hooks/useCampaignSSE";

export default function CampaignDetails() {
  const { id } = useParams();

  const [campaign, setCampaign] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  const [live, setLive] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);

  useEffect(() => {
    getCampaignById(id).then((res) => setCampaign(res.campaign));
    getCampaignInsights(id).then((res) => setSnapshot(res.insights));
  }, [id]);

  useCampaignSSE(getCampaignStreamUrl(id), (data) => {
    setLive(data);
    setUpdatedAt(new Date());
  });

  if (!campaign || !snapshot)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  return (
    <div className="mt-4">
      {/* Campaign Header */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <h4>{campaign.name}</h4>
          <Badge bg={getStatusVariant(campaign.status)}>
            {campaign.status}
          </Badge>
          <div className="text-muted mt-2">
            Platform: {campaign.platforms.join(", ")} | Budget: $
            {campaign.budget.toLocaleString()} | Daily Budget: $
            {campaign.daily_budget.toLocaleString()}
          </div>
        </Card.Body>
      </Card>

      {/* Snapshot */}
      <Section title="Insights Snapshot">
        <Metrics data={snapshot} />
      </Section>

      {/* Live */}
      <Section
        title={
          <>
            Live Metrics <Badge bg="danger">LIVE</Badge>
          </>
        }
      >
        {live ? (
          <>
            <Metrics data={live} />
            <small className="text-muted">
              Last updated: {updatedAt.toLocaleTimeString()}
            </small>
          </>
        ) : (
          <p className="text-muted">Waiting for live updates…</p>
        )}
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5 className="mb-3">{title}</h5>
        {children}
      </Card.Body>
    </Card>
  );
}

function Metrics({ data }) {
  return (
    <Row className="g-3">
      <Metric label="Impressions" value={data.impressions} />
      <Metric label="Clicks" value={data.clicks} />
      <Metric label="Conversions" value={data.conversions} />
      <Metric label="Spend" value={`$${data.spend}`} />
      <Metric label="CTR" value={`${data.ctr}%`} />
      <Metric label="CPC" value={`$${data.cpc}`} />
      <Metric label="Conversion Rate" value={`${data.conversion_rate}%`} />
    </Row>
  );
}

function Metric({ label, value }) {
  return (
    <Col md={3} sm={6}>
      <Card className="border-0 bg-light">
        <Card.Body>
          <div className="text-muted small">{label}</div>
          <h5>{value}</h5>
        </Card.Body>
      </Card>
    </Col>
  );
}

function getStatusVariant(status) {
  switch (status) {
    case "active":
      return "success";
    case "paused":
      return "warning";
    case "completed":
      return "secondary";
    default:
      return "dark";
  }
}
