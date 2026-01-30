import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Array dei film
  const movies = [
    { title: 'Inception', genre: 'Fantascienza', rating: 8.8 },
    { title: 'Il Padrino', genre: 'Thriller', rating: 9.2 },
    { title: 'Titanic', genre: 'Romantico', rating: 7.8 },
    { title: 'Batman', genre: 'Azione', rating: 8.4 },
    { title: 'Interstellar', genre: 'Fantascienza', rating: 8.6 },
    { title: 'Pulp Fiction', genre: 'Thriller', rating: 8.9 },
  ]

  // Estado per il genere selezionato
  const [selectedGenre, setSelectedGenre] = useState('')

  // State per la ricerca del titolo
  const [searchTitle, setSearchTitle] = useState('')

  // State per i film filtrati
  const [filteredMovies, setFilteredMovies] = useState(movies)

  // State per l'ordinamento
  const [sortBy, setSortBy] = useState('title')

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

    // Ordina i film
    if (sortBy === 'title') {
      result = result.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'rating') {
      result = result.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'rating-asc') {
      result = result.sort((a, b) => a.rating - b.rating)
    }

    setFilteredMovies(result)
  }, [selectedGenre, searchTitle, sortBy]) // Dipendenze: il filtro si attiva quando genere, titolo o ordinamento cambiano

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

        <div className="filter-group">
          <label htmlFor="sort-select">Ordina per:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Titolo (A-Z)</option>
            <option value="rating">Rating (Più alto)</option>
            <option value="rating-asc">Rating (Più basso)</option>
          </select>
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
                <div className="movie-info">
                  <strong>{movie.title}</strong>
                  <span className="genre-badge">{movie.genre}</span>
                </div>
                <div className="movie-rating">
                  <span className="rating-stars">⭐ {movie.rating}</span>
                </div>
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
