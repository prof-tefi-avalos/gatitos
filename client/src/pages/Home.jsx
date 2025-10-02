import { useState, useEffect } from "react";
import CatList from "../components/CatList";
import "./Home.css";

const API = "http://localhost:4000/cats";

function Home({ setSelectedCatId, setCurrentPage }) {
  const [cats, setCats] = useState([]);

  const fetchCats = async () => {
    try {
      const res = await fetch(API);

      if (!res.ok) throw new Error("Error al traer los datos");

      const data = await res.json();

      setCats(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  return (
    <div className="home-container">
      <h1>Lista de gatitos</h1>
      <CatList
        cats={cats}
        setSelectedCatId={setSelectedCatId}
        setCurrentPage={setCurrentPage}
      ></CatList>
    </div>
  );
}

export default Home;
