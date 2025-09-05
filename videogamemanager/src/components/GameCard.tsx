import React from "react";
import { Card } from "react-bootstrap";
import DeleteButton from "./DeleteButton";
import FavoriteButton from "./FavoriteButton"
import DetailsButton from "./DetailsButton"

// Game type
export interface Game {
  id: number | string;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

// Props for GameCard
interface GameCardProps {
  game: Game;
  onFavoriteToggle: (id: number | string, isFavorite: boolean) => void;
  onDelete?: (id: number | string) => void; // optional
}


// GameCard functional component taking in GameCardProps and returning a card featuring and image, title, description, and buttons
const GameCard: React.FC<GameCardProps> = ({ game, onFavoriteToggle, onDelete }) => {
  return (
    <Card className="h-100 shadow-sm">
      {game.imgUrl && (
        <Card.Img
          variant="top"
          src={game.imgUrl}
          alt={game.title}
          style={{ objectFit: "cover", height: "200px" }}
        />
      )}

      <Card.Body>
        <Card.Title>{game.title}</Card.Title>
        <Card.Text>
          {game.description.length > 100
            ? game.description.substring(0, 100) + "..."
            : game.description}
        </Card.Text>

        {/* Favorite button */}
      <FavoriteButton
          isFavorite={game.isFavorite}
          onToggle={() => onFavoriteToggle(game.id, !game.isFavorite)}
          />

        {/* Details button */}
        <DetailsButton gameId={game.id} />

        {/* Delete button, only render if onDelete exists */}
          {onDelete && <DeleteButton onDelete={() => onDelete(game.id)} />}
      </Card.Body>
    </Card>
  );
};

export default GameCard;
