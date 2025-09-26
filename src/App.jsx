import Portfolio from "./components/Portfolio";

export default function App() {
  return (
    <>
      <header
        className="d-flex align-items-center justify-content-center bg-light"
        style={{ height: "50vh" }}
      >
        <h1>Welcome to My Portfolio 🚀</h1>
      </header>
      <Portfolio />
    </>
  );
}
