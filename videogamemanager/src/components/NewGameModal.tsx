import { Alert, Button, Form, Modal } from "react-bootstrap";
import { useState } from "react";

interface NewGameModalProps {
  show: boolean; 
  onHide: () => void; // Function to close the modal
}

// NewGameModal component for creating new games
function NewGameModal({ show, onHide }: NewGameModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imgUrl: "",
  });

  // State to track if we're currently saving the game (for loading state)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Function to handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev, // Keep all existing values
      [name]: value, // Update only the changed field
    }));
  };

  // Function to handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset error state
    setError("");
    setIsLoading(true);

// Fetch from the API
    try {
      const response = await fetch(
        "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/games",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            // Add some default values
            isFavorite: false,
            createdAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create recipe");
      }

      // Reset form and close modal on success
      setFormData({
              title: "",
              description: "",
              imgUrl: ""
      });
      onHide();

      // Refresh the page to show the new game
      window.location.reload();
    } catch (err) {
      setError("Failed to create game. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

// Modal component that can be shown/hidden
  return (

    <Modal show={show} onHide={onHide} size="lg">
      {/* Modal header with title and close button */}
      <Modal.Header closeButton>
        <Modal.Title>Add Another Game</Modal.Title>
      </Modal.Header>

      {/* Modal body contains the form */}
      <Modal.Body>
        {/* Show error message if there's an error */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Form for creating new game */}
        <Form onSubmit={handleSubmit}>
          {/* Game title field */}
          <Form.Group className="mb-3">
            <Form.Label>Game Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter game title"
            />
          </Form.Group>

          {/* Game description field */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Brief description of the game"
            />
          </Form.Group>

          {/* Game image URL field */}
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="url"
              name="imgUrl"
              value={formData.imgUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/best_game_ever"
            />
            <Form.Text className="text-muted">
              Optional: Add a URL to an image of your game
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>

      {/* Modal footer with action buttons */}
      <Modal.Footer>
        {/* Cancel button - closes the modal */}
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>

        {/* Save button - submits the form */}
        <Button variant="primary" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Game"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default NewGameModal;
