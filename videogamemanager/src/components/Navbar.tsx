import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState } from "react";
import NewGameModal from "./NewGameModal";
import n64logo from "./n64.png";

function AppNavbar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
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
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/games">
                All Games
              </Nav.Link>
              <Nav.Link as={Link} to="/favorites">
                Favorites
              </Nav.Link>
              <Nav.Link as={Link} to="/contact">
                Contact
              </Nav.Link>
            </Nav>

            {/* Add Game button triggers modal */}
            <Button variant="success" onClick={() => setShowModal(true)}>
              + Add Game
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Modal itself */}
      <NewGameModal show={showModal} onHide={() => setShowModal(false)} />
    </>
  );
}

export default AppNavbar;
