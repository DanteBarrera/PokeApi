import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { getCountries } from './services/ServicioPaises';
import Pagination from './components/Pagination'; 

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      const result = await getCountries();

      if (result.ok) {
        setCountries(result.data);
      } else {
        setError(result.error);
      }
      setLoading(false);
    };

    fetchCountries();
  }, []);

  if (loading) {
    return <h2 className="cargando">Cargando países, espera...</h2>;
  }

  if (error) {
    return <h2 className="error">Error: {error}</h2>;
  }

  return (
    <div className="container">
      <h1>Explorador de Países</h1>
      <Pagination data={countries} />      
    </div>
  );
}

export default App;