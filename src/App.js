import "./App.css";
import useWindowSize from "./hooks/useWindowSize";

function App() {
  const { width, height } = useWindowSize();

  return (
    <div className="app">
      <h1>Streaming Website Demo</h1>
      <p>Window Width: {width}px</p>
      <p>Window Height: {height}px</p>

      {width < 768 ? (
        <div className="mobile-layout">
          <h2>Mobile Layout</h2>
          <p>Compact interface for phones.</p>
        </div>
      ) : (
        <div className="desktop-layout">
          <h2>Desktop Layout</h2>
          <p>Full-sized interface for laptops and desktops.</p>
        </div>
      )}
    </div>
  );
}

export default App;
