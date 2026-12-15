import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import CartProvider from './cart/CartProvider.jsx'
import { endOpening } from './opening.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)

// Fade out the preloader from index.html once the app has rendered and the opening has played
// (index.html's inline script resolves window.mmPreloaderShown after the name, "Poet" and a short hold).
const preloader = document.getElementById('mm-preloader');
if (preloader) {
  Promise.resolve(window.mmPreloaderShown).then(() => requestAnimationFrame(() => endOpening(preloader)));
}
