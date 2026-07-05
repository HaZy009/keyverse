import { CheckCircle, AlertCircle } from "lucide-react";
import "./Toast.css";

function Toast({ message, type = "success", visible }) {
  if (!visible) return null;

  return (
    <div className={`toast toast--${type}`}>
      {type === "success" ? (
        <CheckCircle size={18} />
      ) : (
        <AlertCircle size={18} />
      )}

      <span>{message}</span>
    </div>
  );
}

export default Toast;
