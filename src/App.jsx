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

  // State per i film filtrati
  const [filteredMovies, setFilteredMovies] = useState(movies)

  // useEffect per filtrare i film quando cambia il genere
  useEffect(() => {
    if (selectedGenre === '') {
      // Se non è selezionato alcun genere, mostra tutti i film
      setFilteredMovies(movies)
    } else {
      // Filtra i film in base al genere selezionato
      const filtered = movies.filter(movie => movie.genre === selectedGenre)
      setFilteredMovies(filtered)
    }
  }, [selectedGenre]) // Dipendenza: il filtro si attiva quando selectedGenre cambia

  // Estrae i generi unici dall'array dei film
  const uniqueGenres = [...new Set(movies.map(movie => movie.genre))]

  return (
    <div className="app-container">
      <h1>🎬 Movie Filter</h1>

      <div className="filter-section">
        <label htmlFor="genre-select">Seleziona un genere:</label>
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
    </div>
  )
}

export default App
