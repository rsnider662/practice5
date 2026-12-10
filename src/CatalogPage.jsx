import { getBooks } from "./api";
import { useLoad } from "./useLoad";
import { useFavorites } from "./useFavorites";
import BookCard from "./BookCard";
import RequestError from "./RequestError";

export default function CatalogPage() {
    const {favoriteIds, addFavorite} = useFavorites();
    const {data: books, loading, error, retry} = useLoad(getBooks, 1);
    if (loading) return <p>Загрузка...</p>;
    if (error) return (
        <RequestError error={error} onRetry={retry} />
    )
    if (!books.length) return <p>Книг пока нет</p>
    return (
        <section>
            <h1>Книги</h1>
            {books.map(book =>
                <BookCard key={book.id} book={book} isFavorite={favoriteIds.includes(book.id)} onAdd={addFavorite} />
            )}
        </section>
    );
}