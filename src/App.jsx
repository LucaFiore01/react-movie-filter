import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Array dei film
  const movies = [
    { title: 'Inception', genre: 'Fantascienza' },
    { title: 'Il Padrino', genre: 'Thriller' },
    { title: 'Titanic', genre: 'Romantico' },
    { title: 'Batman', genre: 'Azione' },
    { title: 'Interstellar', genre: 'Fantascienza' },
    { title: 'Pulp Fiction', genre: 'Thriller' },
  ]

  // Estado per il genere selezionato
  const [selectedGenre, setSelectedGenre] = useState('')

  // State per la ricerca del titolo
  const [searchTitle, setSearchTitle] = useState('')

  // State per i film filtrati
  const [filteredMovies, setFilteredMovies] = useState(movies)

  // useEffect per filtrare i film quando cambia il genere o la ricerca
  useEffect(() => {
    let result = movies

    // Filtra per genere
    if (selectedGenre !== '') {
      result = result.filter(movie => movie.genre === selectedGenre)
    }

    // Filtra per titolo (case-insensitive)
    if (searchTitle !== '') {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(searchTitle.toLowerCase())
      )
    }

    setFilteredMovies(result)
  }, [selectedGenre, searchTitle]) // Dipendenze: il filtro si attiva quando genere o titolo cambiano

  // Estrae i generi unici dall'array dei film
  const uniqueGenres = [...new Set(movies.map(movie => movie.genre))]

  return (
    <div className="app-container">
      <h1>🎬 Movie Filter</h1>

      <div className="filter-section">
        <div className="filter-group">
          <label htmlFor="genre-select">Genere:</label>
          <select
            id="genre-select"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="">Tutti i film</option>
            {uniqueGenres.map(genre => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="search-input">Cerca titolo:</label>
          <input
            id="search-input"
            type="text"
            placeholder="Scrivi il titolo..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            className="search-input"
          />
        </div>

        {(selectedGenre || searchTitle) && (
          <button
            className="reset-btn"
            onClick={() => {
              setSelectedGenre('')
              setSearchTitle('')
            }}
          >
            Resetta filtri
          </button>
        )}
      </div>

      <div className="movies-section">
        <h2>Film disponibili ({filteredMovies.length})</h2>
        {filteredMovies.length > 0 ? (
          <ul className="movies-list">
            {filteredMovies.map((movie, index) => (
              <li key={index} className="movie-item">
                <strong>{movie.title}</strong>
                <span className="genre-badge">{movie.genre}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-movies">Nessun film trovato per questo genere.</p>
        )}
      </div>

      <div className="stats-section">
        <h3>Statistiche</h3>
        <div className="genre-stats">
          {uniqueGenres.map(genre => {
            const count = movies.filter(movie => movie.genre === genre).length
            return (
              <div key={genre} className="stat-item">
                <span className="stat-label">{genre}</span>
                <span className="stat-count">{count}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
