import { useState } from "react";

 export default function AddExample() {
  const [favoriteIds, setFavoriteIds] = useState([]);
  function AddFavorite(id) {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev : [...prev, id]
    );
  }
  return <>
    <button onClick={() => AddFavorite(2)}>Добавить Хоббита</button>
    <p>Избранных книг: {favoriteIds.length}</p>
  </>;
 }