import { Button } from "react-bootstrap";

interface DeleteButtonProps {
  onDelete: () => void;
}

// Delete button 
export default function DeleteButton({ onDelete }: DeleteButtonProps) {
  return (
    <Button
      variant="danger"
      size="sm"
      onClick={onDelete}
    >
      🗑 Delete
    </Button>
  );
}
