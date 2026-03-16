// components/LoadingState.jsx
import './LoadingState.css';

export default function LoadingState({ message }) {
  return (
    <div className="loading-state">
      <div className="loading-dot"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}