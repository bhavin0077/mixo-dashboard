import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function AppNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={NavLink} to="/">
          <strong>Mixo Ads</strong>{" "}
          <Badge bg="primary" className="ms-1">
            Dashboard
          </Badge>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className="me-2"
            >
              Overview
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/campaigns"
            >
              Campaigns
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
