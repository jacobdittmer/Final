import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";


// Footer function with an updating date and more links to the pages
function Footer() {
  return (
    <footer className="app-footer">
      <Container>
        <Row className="align-items-center text-center text-md-start">
          <Col md={6}>
            <p className="mb-0">© {new Date().getFullYear()} Nintendo 64 Library</p>
          </Col>
          <Col md={6} className="text-md-end">
            <a href="/games" className="footer-link">All Games</a>
            <a href="/favorites" className="footer-link">Favorites</a>
            <a href="/contact" className="footer-link">Contact</a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
