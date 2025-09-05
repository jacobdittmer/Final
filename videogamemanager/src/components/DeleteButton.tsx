import { Button } from "react-bootstrap";

interface DeleteButtonProps {
  onDelete: () => void;
}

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
