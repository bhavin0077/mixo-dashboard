import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import { getCampaigns } from "../api/campaigns";

export default function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCampaigns()
      .then((res) => setCampaigns(res.campaigns))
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
    return (
      <Alert variant="danger" className="mt-3">
        {error}
      </Alert>
    );

  return (
    <div className="mt-4">
      <h2 className="mb-3">Campaigns</h2>

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Platform</th>
            <th>Total Budget</th>
            <th>Daily Budget</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {campaigns.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>

              <td>
                <Badge bg={getStatusVariant(c.status)}>
                  {c.status}
                </Badge>
              </td>

              <td>{c.platforms.join(", ")}</td>

              <td>${c.budget.toLocaleString()}</td>
              <td>${c.daily_budget.toLocaleString()}</td>

              <td>
                {new Date(c.created_at).toLocaleDateString()}
              </td>

              <td>
                <Link
                  to={`/campaigns/${c.id}`}
                  className="btn btn-sm btn-primary"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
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
