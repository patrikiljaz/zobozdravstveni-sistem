import { useState, useEffect } from 'react';
import api from '../api';

function Urnik() {
  const [datum, setDatum] = useState(new Date().toISOString().split('T')[0]);
  const [termini, setTermini] = useState([]);
  const [napaka, setNapaka] = useState('');

  useEffect(() => {
    naloziTermine();
  }, [datum]);

  async function naloziTermine() {
    if (!datum || datum.length !== 10) return;

    try {
      const response = await api.get(`/termini?datum=${datum}`);
      setTermini(response.data);
    } catch (err) {
      setNapaka('Napaka pri nalaganju terminov');
    }
  }

  async function odpovejTermin(id) {
    try {
      await api.patch(`/termini/${id}/status`, { status: 'odpovedan' });
      naloziTermine();
    } catch (err) {
      setNapaka('Napaka pri odpovedi termina');
    }
  }

  return (
    <div>
      <h2>Urnik</h2>
      <input
        type="date"
        value={datum}
        onChange={(e) => setDatum(e.target.value)}
        style={{ padding: '0.5rem', marginBottom: '1rem' }}
      />

      {napaka && <p style={{ color: 'red' }}>{napaka}</p>}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Čas</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Pacient</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Zobozdravnik</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Razlog</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Akcija</th>
          </tr>
        </thead>
        <tbody>
          {termini.map((t) => (
            <tr key={t.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '0.5rem' }}>{t.cas_zacetka} - {t.cas_konca}</td>
              <td style={{ padding: '0.5rem' }}>{t.pacient_ime} {t.pacient_priimek}</td>
              <td style={{ padding: '0.5rem' }}>{t.zdravnik_ime} {t.zdravnik_priimek}</td>
              <td style={{ padding: '0.5rem' }}>{t.razlog}</td>
              <td style={{ padding: '0.5rem' }}>{t.status}</td>
              <td style={{ padding: '0.5rem' }}>
                {t.status === 'rezerviran' && (
                  <button onClick={() => odpovejTermin(t.id)}>Odpovej</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Urnik;