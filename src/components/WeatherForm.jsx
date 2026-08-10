import { useState } from 'react';
import Card from './UI/Card';
import './WeatherForm.css';

function WeatherForm(props) {
  const [enteredCity, setEnteredCity] = useState('');

  function cityChangeHandler(event) {
    setEnteredCity(event.target.value);
  }

  function submitHandler(event) {
    event.preventDefault();

    const trimmedCity = enteredCity.trim();
    if (trimmedCity.length === 0) {
      return; // don't search on a blank field
    }

    console.log('Searching for:', trimmedCity);
    props.onSearch(trimmedCity);
  }

  return (
    <Card className="weather-form">
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter a city (e.g. Ogden, Utah)"
          value={enteredCity}
          onChange={cityChangeHandler}
        />
        <button type="submit">Search</button>
      </form>
    </Card>
  );
}

export default WeatherForm;