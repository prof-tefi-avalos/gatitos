import "./CatList.css";

const CatList = ({ cats, setSelectedCatId, setCurrentPage }) => {
  const onSelectedCat = (id) => {
    setSelectedCatId(id);
    setCurrentPage("Detail");
  };

  return (
    <ul>
      {cats.map((cat) => {
        return (
          <li>
            <button onClick={() => onSelectedCat(cat.id)}>{cat.name}</button>
          </li>
        );
      })}
    </ul>
  );
};

export default CatList;
