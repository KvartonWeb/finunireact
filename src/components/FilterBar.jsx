export const MOVIE_CATEGORIES = [
  { value: "popular", label: "Popular" },
  { value: "top_rated", label: "Top Rated" },
  { value: "now_playing", label: "Now Playing" },
  { value: "upcoming", label: "Upcoming" },
]

export const TV_CATEGORIES = [
  { value: "popular", label: "Popular" },
  { value: "top_rated", label: "Top Rated" },
  { value: "on_the_air", label: "On the Air" },
  { value: "airing_today", label: "Airing Today" },
]

const currentYear = new Date().getFullYear()
const YEARS = []
for (let y = currentYear; y >= currentYear - 44; y--) {
  YEARS.push(String(y))
}

function FilterBar({
  categories,
  category,
  onCategoryChange,
  genres,
  genreId,
  onGenreChange,
  year,
  onYearChange,
  disabled = false,
  searching = false,
}) {
  const locked = disabled || searching

  return (
    <div className={`filter-bar ${searching ? "filter-bar-muted" : ""}`}>
      <div className="filter-group filter-categories">
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            className={`filter-chip ${category === cat.value ? "active" : ""}`}
            onClick={() => onCategoryChange(cat.value)}
            disabled={locked}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="filter-selects">
        <label className="filter-field">
          <span className="filter-label">Genre</span>
          <select
            className="filter-select"
            value={genreId}
            onChange={(e) => onGenreChange(e.target.value)}
            disabled={locked}
          >
            <option value="">All genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span className="filter-label">Year</span>
          <select
            className="filter-select"
            value={year}
            onChange={(e) => onYearChange(e.target.value)}
            disabled={locked}
          >
            <option value="">All years</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      {searching && (
        <p className="filter-hint">Clear search to use filters again</p>
      )}
    </div>
  )
}

export default FilterBar
