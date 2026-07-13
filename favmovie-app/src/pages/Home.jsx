import MovieCard from "../components/MovieCard"
import { useState, useEffect} from "react"
import { searchMovie, getMovieList } from "../services/api"

function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        const loadMovieList = async () => {
            try {
                const movieList = await getMovieList()
                setMovies(movieList)
            }  catch (err) {
                console.log(err)
                setError("Failed to load movies...")
            }
            finally {
                setLoading(false)

            }
        }
        loadMovieList()

    }, [])

    const handleSearch = async (e) => {
        e.preventDefault();
            if (!searchQuery.trim()) return 
            if (loading) return

            setLoading(true)
            
            try {
                const searchResults = await searchMovie(searchQuery)
                setMovies(searchResults)
                setError(null)
            } catch (err) {
                console.log(err)
                setError("Failed to search movies")

            } finally {
                setLoading(false)
            }


    }
    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search for movies..."
            className="search-input"
            value = {searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            >
            </input>
            <button type="submit" className="search-button">Search</button>
        </form>

        {error && <div className="error-message">{error}</div>}


    {loading ? (<div className="loading"> loading </div> )
    : (        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
        )}


    </div>

}

export default Home