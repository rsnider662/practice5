import { useState } from "react";
import { FavoritesContext } from "./FavoriteContext";

export default function FavoritesProvider({children}) {
    const [favoriteIds, setFavoritesIds] = useState([]);
    function addFavorite(id) {
        setFavoritesIds(prev =>
            prev.includes(id) ? prev : [...prev, id]);
    }
    function removeFavorite(id) {
        setFavoritesIds(prev => prev.filter(x => x !== id));
    }
    const value = {favoriteIds, addFavorite, removeFavorite};
    return <FavoritesContext value={value}>{children}</FavoritesContext>;
}