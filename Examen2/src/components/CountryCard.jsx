const CountryCard = ({ country }) => {
  const capital = (country.capital && country.capital.length > 0) 
    ? country.capital[0] 
    : 'No se tiene registro';

  let currencyDisplay = 'No se tiene registro';
  if (country.currencies && Object.keys(country.currencies).length > 0) {
    const firstCurrencyKey = Object.keys(country.currencies)[0];
    const currencyObj = country.currencies[firstCurrencyKey];
    
    if (currencyObj) {
      const currName = currencyObj.name || 'Sin nombre';
      const currSymbol = currencyObj.symbol || 'Sin símbolo';
      currencyDisplay = `${currName} (${currSymbol})`;
    }
  }

  return (
    <div className="countryCard">
      <h3>{country.name?.common || 'Desconocido'}</h3>
      <p>Nombre oficial: {country.name?.official || 'Desconocido'}</p>
      <p>Capital: {capital}</p>
      <p>Moneda: {currencyDisplay}</p>
    </div>
  );
};

export default CountryCard;