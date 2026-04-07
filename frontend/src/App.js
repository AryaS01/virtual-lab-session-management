import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import RecordDetailPage from './pages/RecordDetailPage';
import SuccessPage from './pages/SuccessPage';
import FailurePage from './pages/FailurePage';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="nav-brand" style={{ textDecoration: 'none' }}>
          <div className="nav-brand-icon">🔬</div>
          <div>
            <div className="nav-brand-text">VLAB_SYS</div>
            <div className="nav-brand-sub">Virtual Laboratory</div>
          </div>
        </NavLink>
        <ul className="nav-links">
          <li><NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/search" className={({isActive}) => isActive ? 'active' : ''}>Search Session</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      Virtual Laboratory Session Management System &mdash; Developed by Aryalekshmi S-25MCS0059
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/record/:sessionId" element={<RecordDetailPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/failure" element={<FailurePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
