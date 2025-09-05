import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import n64logo from "../assets/n64.png";

interface AppNavbarProps {
  onNewGame: () => void; // Prop from Layout to trigger modal
}

// Custom Navbar featuring Logo, links to pages, and new game modal
function AppNavbar({ onNewGame }: AppNavbarProps) {
  return (
    <Navbar style={{ backgroundColor: "#1e1e2f" }} variant="dark" expand="lg">
      <Container>
        {/* Logo and title */}
        <Navbar.Brand as={Link} to="/">
          <img
            src={n64logo}
            alt="N64 logo"
            width="40"
            height="40"
            className="me-2"
          />
          N64 Game Manager
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/games">All Games</Nav.Link>
            <Nav.Link as={Link} to="/favorites">Favorites</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>

          {/* Trigger modal via prop */}
          <Button variant="success" onClick={onNewGame}>
            + Add Game
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
