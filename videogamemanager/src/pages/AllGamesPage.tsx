import { useEffect, useState } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import GameCard from "../components/GameCard";
import LoadingSpinner from "../components/LoadingSpinner";

// Define the Game interface
interface Game {
  id: number | string;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

// Setting state of the games, loading, and errors
function AllGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


// Fetching games from the API and handling errors
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch games");
        }

        const data = await response.json();
        setGames(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Games Not Loaded - Refresh?");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  // Toggle favorite status, uses individual game id from API
  const handleFavoriteToggle = async (id: string | number, isFavorite: boolean) => {
    try {
      const response = await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isFavorite }),
        }
      );

      if (!response.ok) throw new Error("Failed to update favorite status");

      // Update local state
      setGames((prevGames) =>
        prevGames.map((game) =>
          game.id === id ? { ...game, isFavorite } : game
        )
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };
// After loading, a grid of the games is returned
  return (
    <Container className="mt-4">
      <h1 className="mb-4">All Games</h1>

      {/* Loading spinner */}
      {loading && (
        <div className="text-center">
          <LoadingSpinner />
        </div>
      )}

      {/* Error message */}
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Games grid */}
      {!loading && !error && (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {games.map((game) => (
            <Col key={game.id}>
              <GameCard game={game} onFavoriteToggle={handleFavoriteToggle} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default AllGamesPage;
