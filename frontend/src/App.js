import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Urnik from './pages/Urnik';
import Pacienti from './pages/Pacienti';
import Kartoteka from './pages/Kartoteka';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', background: '#534AB7' }}>
        <Link to="/" style={{ color: 'white', marginRight: '1rem' }}>Prijava</Link>
        <Link to="/urnik" style={{ color: 'white', marginRight: '1rem' }}>Urnik</Link>
        <Link to="/pacienti" style={{ color: 'white', marginRight: '1rem' }}>Pacienti</Link>
      </nav>
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/urnik" element={<Urnik />} />
          <Route path="/pacienti" element={<Pacienti />} />
          <Route path="/pacienti/:id" element={<Kartoteka />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;