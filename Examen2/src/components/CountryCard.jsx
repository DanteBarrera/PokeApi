const CountryCard = ({ country })=>{
  const capital = country.capital ? country.capital[0] : 'No se tiene registro';
  let currencyDisplay = 'No se tiene registro';
  if (country.currencies) {
    const firstCurrencyKey = Object.keys(country.currencies)[0];
    const currencyObj = country.currencies[firstCurrencyKey];
    currencyDisplay = `${currencyObj.name} (${currencyObj.symbol || 'No cuenta con simbolo'})`;
  }

  return (
    <div className="countryCard">
      <h3>{country.name.common}</h3>
      <p>Nombre oficial{country.name.official}</p>
      <p>Capital: {capital}</p>
      <p>Moneda: {currencyDisplay}</p>
    </div>
  );
};

export default CountryCard;