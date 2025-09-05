import { Row, Col, Alert } from "react-bootstrap";
import GameCard from "./GameCard";

interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

interface GameListProps {
  games: Game[];
  onFavoriteToggle: (id: number | string, isFavorite: boolean) => void;
  onDelete: (id: number | string) => void;
}

function GameList({ games, onFavoriteToggle, onDelete }: GameListProps) {
  if (games.length === 0) {
    return <Alert variant="info">No games found.</Alert>;
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {games.map((game) => (
        <Col key={game.id}>
          <GameCard
            game={game}
            onFavoriteToggle={onFavoriteToggle}
            onDelete={onDelete}
          />
        </Col>
      ))}
    </Row>
  );
}

export default GameList;