import { Button } from "react-bootstrap";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}
// Favorite button component with isFavorite ternary operator
function FavoriteButton({ isFavorite, onToggle }: FavoriteButtonProps) {
  return (
    <Button
      variant={isFavorite ? "info" : "outline-info"}
      size="sm"
      onClick={onToggle}
    >
      {isFavorite ? "★ Unfavorite" : "☆ Favorite"}
    </Button>
  );
}

export default FavoriteButton;