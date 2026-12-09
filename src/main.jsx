import { BrowserRouter } from 'react-router'
import { createRoot } from 'react-dom/client'
import FavoritesProvider from './FavoritesProvider.jsx'
import './index.css'
import App from './App.jsx'

const root = createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <FavoritesProvider>
      <App />
    </FavoritesProvider>
  </BrowserRouter>
);
