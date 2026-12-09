import { getFavorites } from "./favoritesApi";
import { useLoad } from "./useLoad";
import { useFavorites } from "./useFavorites";
import RequestError from "./RequestError";

export default function FavoritesPage() {
    const {favoriteIds, removeFavorite} = useFavorites();
    const {data: books, loading, error, retry} = useLoad(getFavorites, favoriteIds);
    if (loading) return <p>Загрузка...</p>;
    if (error) return (
        <RequestError error={error} onRetry={retry} />
    );
    if (!books.length) return <p>Избранное пусто</p>;
    return books.map(book =>
        <article key={book.id}>
            <h2>{book.title}</h2>
            <button onClick={() => removeFavorite(book.id)}>Удалить</button>
        </article>
    );
}