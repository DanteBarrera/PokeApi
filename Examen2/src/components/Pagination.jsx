import { useState } from 'react';
import CountryCard from './CountryCard';

const Pagination = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; 

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
  
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div>
      <div className="cards-grid">
        {currentItems.map((country, index) => (
         <CountryCard key={country.name.common} country={country} />
        ))}
      </div>
      <div style={{ marginTop: '30px', textAlign: 'center', paddingBottom: '30px' }}>
        <button onClick={goToPreviousPage} disabled={currentPage === 1}>
          Anterior
        </button>
        
        <span style={{ margin: '0 20px' }}>
          Página {currentPage} de {totalPages}
        </span>
        
        <button onClick={goToNextPage} disabled={currentPage === totalPages}>
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Pagination;