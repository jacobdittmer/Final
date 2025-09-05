import { Alert, Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import LoadingSpinner from "../components/LoadingSpinner"

interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

// FavoritesPage component 
function FavoritesPage() {
  // State
  const [favoriteGames, setFavoriteGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Function to fetch favorite games from the API
    const fetchFavoriteGames = async () => {
      try {
        // Make API call to get all games and filter for favorites
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recipes");
        }

        const allGames = await response.json();
        // Filter to only show favorite games
        const favorites = allGames.filter(
          (game: Game) => game.isFavorite
        );
        setFavoriteGames(favorites);
      } catch (err) {
        setError("Failed to load favorite games");
        console.error("Error fetching favorite games:", err);
      } finally {
        setIsLoading(false);
      }
    };


    fetchFavoriteGames();
  }, []);

  // Function to handle favorite toggle for games
  const handleFavoriteToggle = async (
    gameId: string | number,
    isFavorite: boolean
  ) => {
    try {
      // Make API call to update favorite status
      const response = await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${gameId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...favoriteGames.find((g) => g.id === gameId),
            isFavorite,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // If game is unfavorited, remove it from the favorites list
      if (!isFavorite) {
        setFavoriteGames((prev) =>
          prev.filter((game) => game.id !== gameId)
        );
      } else {
        // If game is favorited, update the local state
        setFavoriteGames((prev) =>
          prev.map((game) =>
            game.id === gameId ? { ...game, isFavorite } : game
          )
        );
      }
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    <>
      {/* Page header */}
      <Row className="mb-4">
        <Col>
          <h1 className="mb-3">My Favorite Games</h1>
          <p className="text-muted">
            All your favorites in one place.  Return to All Games to see the full list!
          </p>
        </Col>
      </Row>

      {/* Favorites grid */}
      <Row>
        <Col>
          {/* Loading spinner */}
          {isLoading && <LoadingSpinner />}


          {/* Show error message if there's an error */}
          {error && <Alert variant="danger">{error}</Alert>}

          {/* Show favorites if loaded successfully */}
          {!isLoading && !error && (
            <>
              {/* Game count */}
              <p className="text-muted mb-4">
                {favoriteGames.length === 0
                  ? "No favorite recipes yet"
                  : `Showing ${favoriteGames.length} favorite game${
                      favoriteGames.length !== 1 ? "s" : ""
                    }`}
              </p>

              {/* Favorites grid */}
              {favoriteGames.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                  {favoriteGames.map((game) => (
                    <Col key={game.id}>
                      <GameCard
                        game={game}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </Col>
                  ))}
                </Row>
              ) : (
                <div className="text-center py-5">
                  <div className="mb-3">
                    <span style={{ fontSize: "4rem" }}>❤️</span>
                  </div>
                  <h3 className="text-muted">No Favorite Games Yet</h3>
                  <p className="text-muted mb-4">
                    Add some games here!
                  </p>
                  <a href="/games" className="btn btn-primary">
                    Browse All Games
                  </a>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </>
  );
}

export default FavoritesPage;
