// import { useState } from "react"
import { Link } from "react-router"

export default function BookCard({book, isFavorite, onAdd}) {
  return (
    <article>
      <h2><Link to={`/books/${book.id}`}>
        {book.title}
      </Link></h2>
      <p>{book.author}</p>
      <button disabled={isFavorite} onClick={() => onAdd(book.id)}>
        {isFavorite ? "В избранном" : "В избранное"}
      </button>
    </article>
  )
}