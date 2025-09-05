import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

interface DetailsButtonProps {
  gameId: string | number;
}

// Details button linking to a SingleGamePage showing up
const DetailsButton: React.FC<DetailsButtonProps> = ({ gameId }) => {
  return (
    <Link to={`/games/${gameId}`} style={{ textDecoration: "none" }}>
      <Button variant="primary" size="sm">
        Details
      </Button>
    </Link>
  );
};

export default DetailsButton;
