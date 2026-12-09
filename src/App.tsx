import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import WatchlistPage from './pages/WatchlistPage'
import Home from './pages/Home'
import GameDetail from "./pages/GameDetail.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/watchlist" element={<WatchlistPage />} />
      <Route path="/games/:itadId" element={<GameDetail />} />
    </Routes>
  )
}