import "./Button.css";

function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  icon,
}) {
  return (
    <button
      className={`button button--${variant} button--${size}`}
      type={type}
      onClick={onClick}
    >
      <span>{children}</span>

      {icon && <span className="button__icon">{icon}</span>}
    </button>
  );
}

export default Button;
