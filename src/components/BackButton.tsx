import { useNavigate } from "react-router-dom";

type Props = {
  to?: string;
  label?: string;
};

export function BackButton({ to, label = "Back" }: Props) {
  const navigate = useNavigate();

  function handleClick() {
    if (to) navigate(to);
    else navigate(-1);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "8px 14px",
        marginBottom: 20,
        border: "1px solid #d6d3c9",
        borderRadius: 999,
        background: "#faf9f4",
        color: "#3f4a3a",
        fontSize: 14,
        cursor: "pointer",
      }}
    >
      <span aria-hidden="true">←</span> {label}
    </button>
  );
}

export default BackButton;
