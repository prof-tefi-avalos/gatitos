import "./CatPage.css";

function CatPage({data}) {
  return (
    <div className="catpage-container">
      <h1>Cat Page</h1>
      <h2>{data.name}</h2>
      <p>{data.descripcion}</p>
    </div>
  );
}

export default CatPage;