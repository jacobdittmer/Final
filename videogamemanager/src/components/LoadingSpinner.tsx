import n64Icon from "../assets/n64.png"
import "./LoadingSpinner.css"; 

//Custom LoadingSpinner featuring the Nintendo 64 Logo
function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <img src={n64Icon} alt="Loading..." className="spinner-icon" />
    </div>
  );
}

export default LoadingSpinner;
