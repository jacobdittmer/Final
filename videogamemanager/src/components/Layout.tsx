import { Container } from "react-bootstrap";
import AppNavbar from "../components/Navbar";
import NewGameModal from "../components/NewGameModal";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Footer from "./Footer/Footer"

// Layout component that wraps all pages
function Layout() {
  // State to control whether the new game modal is shown or hidden
  const [showNewGameModal, setShowNewGameModal] = useState(false);

  return (
    // Main app container - navbar will always be visible
    <div className="app-container">
      {/* Navbar component that appears on all pages */}
      <AppNavbar onNewGame={() => setShowNewGameModal(true)} />

      {/* Main content area */}
      <main className="main-content">
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />

      {/* Modal for creating new games */}
      <NewGameModal
        show={showNewGameModal}
        onHide={() => setShowNewGameModal(false)}
      />
    </div>
  );
}

export default Layout;