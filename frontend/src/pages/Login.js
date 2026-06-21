import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [napaka, setNapaka] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setNapaka('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password,
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('ime', response.data.ime);

      navigate('/urnik');
    } catch (err) {
      setNapaka('Napačno uporabniško ime ali geslo');
    }
  }

  return (
    <div style={{ maxWidth: '320px', margin: '2rem auto' }}>
      <h2>Prijava v sistem</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Uporabniško ime</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Geslo</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        {napaka && <p style={{ color: 'red' }}>{napaka}</p>}
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Prijava</button>
      </form>
    </div>
  );
}

export default Login;