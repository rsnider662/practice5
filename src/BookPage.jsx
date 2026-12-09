import { Link, useParams } from "react-router";
import { getBook } from "./api";
import { useLoad } from "./useLoad";
import { useFavorites } from "./useFavorites";
import BookCard from "./BookCard";
import RequestError from "./RequestError";

export default function BookPage() {
    const {id} = useParams();
    const {favoriteIds, addFavorite} = useFavorites();
    const {data: book, loading, error, retry} = useLoad(getBook, id);
    if (loading) return <p>Загрузка...</p>;
    if (error) return (
        <RequestError error={error} onRetry={retry} />
    );
    return (
        <section>
            <BookCard book={book} isFavorite={favoriteIds.includes(book.id)} onAdd={addFavorite} />
            <p>{book.description}</p>
            <Link to="/">Все книги</Link>
        </section>
    );
}