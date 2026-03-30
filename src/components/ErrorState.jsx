function ErrorState({ title = "Something went wrong", message }) {
  return (
    <div
      style={{
        padding: "32px",
        margin: "24px",
        backgroundColor: "#fff4f4",
        border: "1px solid #f1b5b5",
        borderRadius: "12px",
        color: "#5c1d1d",
      }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p style={{ marginBottom: 0 }}>{message}</p>
    </div>
  );
}

export default ErrorState;
