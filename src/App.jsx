import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import TvShows from './pages/TvShows'
import Favorites from './pages/Favorites'
import Header from './components/Header'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (
    <MovieProvider>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tv" element={<TvShows />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
