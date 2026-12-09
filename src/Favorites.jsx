import { books } from "./books";

// export default function Favorites({ favoriteIds }) {
//   const favoriteBooks = books.filter(book =>
//     favoriteIds.includes(book.id));
//     return <>
//       <p>Избранных книг: {favoriteIds.length}</p>
//       {favoriteBooks.length === 0 && <p>Избранное пусто</p>}
//       <ul>
//         {favoriteBooks.map(book => (
//           <li key={book.id}>{book.title}</li>
//         ))}
//       </ul>
//     </>
// }

export default function Favorites({books, favoriteIds, onRemove}) {
  return books.filter(b =>
    favoriteIds.includes(b.id)).map(b =>
      <p key={b.id}>{b.title}
        <button onClick={() => onRemove(b.id)}>Удалить</button>
      </p>
    );
}