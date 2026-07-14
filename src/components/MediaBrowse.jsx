import { useState, useEffect } from "react"
import MovieCard from "./MovieCard"
import FilterBar, { MOVIE_CATEGORIES, TV_CATEGORIES } from "./FilterBar"
import Pagination from "./Pagination"
import { getMediaList, searchMedia, getGenres } from "../services/api"
import { useMovieFavoriteIds } from "../contexts/MovieContext"

function MediaBrowse({ mediaType = "movie" }) {
  const favoriteIds = useMovieFavoriteIds()
  const categories = mediaType === "movie" ? MOVIE_CATEGORIES : TV_CATEGORIES
  const isMovie = mediaType === "movie"

  const [items, setItems] = useState([])
  const [genres, setGenres] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [category, setCategory] = useState("popular")
  const [genreId, setGenreId] = useState("")
  const [year, setYear] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [searchInput, setSearchInput] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    getGenres(mediaType, controller.signal)
      .then(setGenres)
      .catch((err) => {
        if (err.name !== "AbortError") console.log(err)
      })

    return () => controller.abort()
  }, [mediaType])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError(null)

      try {
        let data
        if (searchQuery) {
          data = await searchMedia({
            mediaType,
            query: searchQuery,
            page,
            signal: controller.signal,
          })
        } else {
          data = await getMediaList({
            mediaType,
            page,
            category,
            genreId,
            year,
            signal: controller.signal,
          })
        }

        setItems(data.results)
        setTotalPages(data.totalPages)
        setTotalResults(data.totalResults)
      } catch (err) {
        if (err.name === "AbortError") return
        console.log(err)
        setError(
          searchQuery
            ? "Search failed, try again"
            : `Failed to load ${isMovie ? "movies" : "TV shows"}`,
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [mediaType, page, category, genreId, year, searchQuery, isMovie])

  function resetPage() {
    setPage(1)
  }

  function handleSearch(e) {
    e.preventDefault()
    const q = searchInput.trim()
    if (!q) return
    setSearchQuery(q)
    resetPage()
  }

  function clearSearch() {
    setSearchInput("")
    setSearchQuery("")
    resetPage()
  }

  function changePage(next) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="home">
      <div className="browse-toolbar">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder={isMovie ? "Search for movies..." : "Search for TV shows..."}
            className="search-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={clearSearch}
              disabled={loading}
            >
              Clear
            </button>
          )}
          <button type="submit" className="search-button" disabled={loading}>
            Search
          </button>
        </form>

        <FilterBar
          categories={categories}
          category={category}
          onCategoryChange={(value) => {
            setCategory(value)
            resetPage()
          }}
          genres={genres}
          genreId={genreId}
          onGenreChange={(value) => {
            setGenreId(value)
            resetPage()
          }}
          year={year}
          onYearChange={(value) => {
            setYear(value)
            resetPage()
          }}
          disabled={loading}
          searching={!!searchQuery}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {!error && !loading && (
        <p className="browse-results-meta">
          {totalResults.toLocaleString()} results
          {searchQuery ? ` for "${searchQuery}"` : ""}
          {totalPages > 1 ? ` · Page ${page} of ${totalPages}` : ""}
        </p>
      )}

      {loading ? (
        <div className="loading">loading</div>
      ) : (
        <>
          <div className="movies-grid">
            {items.map((item) => (
              <MovieCard
                key={item.id}
                movie={item}
                favorite={favoriteIds.has(item.id)}
              />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={changePage}
            disabled={loading}
          />
        </>
      )}
    </div>
  )
}

export default MediaBrowse
