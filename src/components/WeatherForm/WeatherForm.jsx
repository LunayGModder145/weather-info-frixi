function WeatherForm({ inputCity, setInputCity, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Busca una ciudad (ej. Sevilla)"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}

export default WeatherForm;