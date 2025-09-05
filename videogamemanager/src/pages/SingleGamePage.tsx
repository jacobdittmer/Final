import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Container, Alert, Card, Button } from "react-bootstrap";
import LoadingSpinner from "../components/LoadingSpinner"
import DeleteButton from "../components/DeleteButton"; // import your component

interface Game {
  id: string;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}


//SingleGamePage function that expands a single GameCard on it's own page
function SingleGamePage() {
  const { id } = useParams<{ id: string }>();
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

//Fetches game from API
  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(
          `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch game details");
        }

        const data = await response.json();
        setGame(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);

  const handleToggleFavorite = async () => {
    if (!game) return;
    try {
      const updated = { ...game, isFavorite: !game.isFavorite };
      await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${game.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updated),
        }
      );
      setGame(updated);
    } catch (err) {
      console.error("Error toggling favorite:", err);
    }
  };

  // This function will be passed to DeleteButton
  const handleDelete = async (gameId: string) => {
    try {
      await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${gameId}`,
        { method: "DELETE" }
      );
      navigate("/games");
    } catch (err) {
      console.error("Error deleting game:", err);
    }
  };

  if (loading)
    return (
      <Container className="mt-4 text-center">
        <LoadingSpinner />
      </Container>
    );
  if (error)
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  if (!game)
    return (
      <Container className="mt-4 text-center">
        <Alert variant="warning">Game not found.</Alert>
        <Link to="/games" style={{ textDecoration: "none" }}>
          <Button variant="secondary">Back to All Games</Button>
        </Link>
      </Container>
    );

// Return a container with the imgUrl on top, and the title, description, favorite button, and delete button underneath
  return (
    <Container className="mt-4 d-flex justify-content-center">
      <Card className="shadow-sm" style={{ maxWidth: "400px", width: "100%" }}>
        {game.imgUrl && (
          <Card.Img
            variant="top"
            src={game.imgUrl}
            alt={game.title}
            style={{ width: "100%", height: "auto", objectFit: "cover" }}
          />
        )}
        <Card.Body>
          <Card.Title>{game.title}</Card.Title>
          <Card.Text>{game.description}</Card.Text>

          <div className="mb-3 d-flex justify-content-between">
            <Button
              variant={game.isFavorite ? "info" : "outline-info"}
              onClick={handleToggleFavorite}
            >
              {game.isFavorite ? "★ Unfavorite" : "☆ Favorite"}
            </Button>

            {/*DeleteButton component */}
            <DeleteButton onDelete={() => handleDelete(game.id)} />
          </div>

          <Link to="/games" style={{ textDecoration: "none" }}>
            <Button variant="secondary" className="w-100">
              Back to All Games
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default SingleGamePage;
