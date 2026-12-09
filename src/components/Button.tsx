interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  loading = false,
  children,
  className = "",
  ...rest
}: Props) {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
