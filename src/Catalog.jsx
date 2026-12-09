// import { books } from "./books"
import BookCard from "./BookCard"

// export default function Catalog(){
//   return (
//     <section>
//       <h1>Книги</h1>
//       {books.map(book => (
//         <BookCard key={book.id} book={book} />
//       ))}
//     </section>
//   )
// }

export default function Catalog({books, onAdd}) {
  return books.map(b =>
    <BookCard key={b.id} book={b} onAdd={onAdd} />
  );
}