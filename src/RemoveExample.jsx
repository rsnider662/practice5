import { useState } from "react";

export default function RemoveExample() {
  const [favoriteIds, setFavoriteIds] = useState([1, 2]);
  function removeFavorite(id) {
    setFavoriteIds(prev => prev.filter(x => x != id));
  }
  return <>
    <button onClick={() => removeFavorite(2)}>Удалить Хоббита</button>
    <p>Избранных книг: {favoriteIds.length}</p>
  </>
}