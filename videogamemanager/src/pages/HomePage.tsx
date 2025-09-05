import { useEffect, useState } from "react";
import { Container, Button, Alert, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import LoadingSpinner from "../components/LoadingSpinner"

interface Game {
  id: number | string;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}


//Custom homepage featuring a carousel of GameCards featuring the first 5
function HomePage() {
  const [featuredGames, setFeaturedGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch games");
        }

        const data: Game[] = await response.json();
        // Just pick first 5 as featured
        setFeaturedGames(data.slice(0, 5));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <Container className="mt-5 text-center">
      {/* Hero Section */}
      <h1 className="display-4 fw-bold mb-3">Welcome to the N64 Game Manager</h1>
      <p className="lead mb-4">
        Relive the classics, manage your favorites, and explore legendary titles.
      </p>

      <Link to="/games" style={{ textDecoration: "none" }}>
        <Button variant="success" size="lg" className="px-5 py-3 mb-5 shadow">
          Explore All Games
        </Button>
      </Link>

      {/* Featured Games Section */}
      <h2 className="mb-4">Featured Games</h2>

      {loading && (
        <div className="text-center">
          <LoadingSpinner />
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && featuredGames.length > 0 && (
        <Carousel
          interval={4000}
          pause="hover"
          className="shadow-lg rounded w-75 mx-auto"
        >
          {featuredGames.map((game) => (
            <Carousel.Item key={game.id}>
              <Card className="text-center border-0">
                {game.imgUrl && (
                  <Card.Img
                    variant="top"
                    src={game.imgUrl}
                    alt={game.title}
                    style={{
                      height: "250px", 
                      objectFit: "contain", 
                      backgroundColor: "#1e1e2f", 
                    }}
                  />
                )}
                <Card.Body>
                  <Card.Title className="fw-bold">{game.title}</Card.Title>
                  <Card.Text>
                    {game.description.length > 100
                      ? game.description.substring(0, 100) + "..."
                      : game.description}
                  </Card.Text>

                  {/* Button under each featured card */}
                  <div className="d-flex justify-content-center gap-3">
                    <Link
                      to={`/games/${game.id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Button variant="primary" size="lg" className="px-4">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>
      )}
    </Container>
  );
}

export default HomePage;
