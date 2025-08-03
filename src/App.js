import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ChannelsPage from './pages/ChannelsPage';
import MoviesPage from './pages/MoviesPage';
import SeriesPage from './pages/SeriesPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <nav style={{background:'#eee', padding:'10px', direction:'rtl'}}>
        <Link to="/dashboard" style={{marginLeft:'10px'}}>الرئيسية</Link>
        <Link to="/channels" style={{marginLeft:'10px'}}>القنوات</Link>
        <Link to="/movies" style={{marginLeft:'10px'}}>الأفلام</Link>
        <Link to="/series" style={{marginLeft:'10px'}}>المسلسلات</Link>
        <Link to="/login" style={{marginLeft:'10px'}}>تسجيل الدخول</Link>
      </nav>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/channels" element={<ChannelsPage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/series" element={<SeriesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
}

export default App;