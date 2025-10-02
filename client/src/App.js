import { useState, useEffect } from "react";
import Home from "./pages/Home";
import AddCat from "./pages/AddCat";
import CatPage from "./pages/CatPage";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [selectedCat, setSelectedCat] = useState(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleInicio = () => setCurrentPage("Home");
  const handleAdoptar = () => setCurrentPage("Add");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  useEffect(() => {
    fetch(`http://localhost:4000/cats/${selectedCatId}`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSelectedCat(data);
      });
  }, [selectedCatId]);

  return (
    <div className="App">
      <nav>
        <button onClick={handleInicio} id={selectedCatId}>
          Inicio
        </button>
        <button onClick={handleAdoptar}>Adoptar gatito</button>
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙 Modo oscuro" : "☀️ Modo claro"}
        </button>
      </nav>

      {currentPage === "Home" && (
        <Home
          setSelectedCatId={setSelectedCatId}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "Add" && <AddCat />}
      {currentPage === "Detail" && <CatPage data={selectedCat} />}
    </div>
  );
}

export default App;
