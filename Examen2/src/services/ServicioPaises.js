import axios from 'axios';

export const getCountries = async()=>{
  try {
    const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,capital,currencies');

    return { 
        ok: true, 
        data: response.data 
    };
  } catch (error) {
    return { ok: false, 
        error: "Error al cargar los países" 
    };
  }
};