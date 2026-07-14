import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"


function Favorites() {
    const {favorites, favoriteIds} = useMovieContext();

    if (favorites.length > 0) {
      return (
        <div className="favorites">
          <h2>Your Favorites</h2>

          <div className="movies-grid">
            {favorites.map((movie) => (
              <MovieCard
                movie={movie}
                key={movie.id}
                compact
                favorite={favoriteIds.has(movie.id)}
              />
            ))}
          </div>
        </div>
      );
    }

    return <div className="favorites-empty">
        <h2>No favorite movies yet</h2>
        <p>Start adding moviews to your favorites</p>
    </div>
    
}

export default Favorites