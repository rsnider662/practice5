import { Routes, Route } from 'react-router'
import Menu from './Menu'
import CatalogPage from './CatalogPage.jsx'
import FavoritesPage from './FavoritesPage.jsx'
import BookPage from "./BookPage.jsx"

export default function App() {
  return <>
    <Menu />
    <Routes>
      <Route path='/' element={<CatalogPage />} />
      <Route path='favorites' element={<FavoritesPage />} />
      {/* <Route path={'/'} element={<Library />} /> */}
      {/* <Route path={'/'} element={<HomePage />} /> */}
      {/* <Route path={'/books'} element={<BooksPage />} /> */}
      <Route path='/books/:id' element={<BookPage />} />
      <Route path='*' element={"Страница не найдена"} />
    </Routes>
  </>
}