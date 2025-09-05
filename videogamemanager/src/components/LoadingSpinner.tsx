import n64Icon from "./n64.png"
import "./LoadingSpinner.css"; // CSS for animation

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <img src={n64Icon} alt="Loading..." className="spinner-icon" />
    </div>
  );
}

export default LoadingSpinner;
