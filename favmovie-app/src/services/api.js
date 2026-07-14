const API_KEY = import.meta.env.VITE_API_KEY
const BASE_URL = import.meta.env.VITE_API_BASE_URL

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

function buildPageResult(data) {
  return {
    results: data.results || [],
    page: data.page || 1,
    totalPages: Math.min(data.total_pages || 1, 500),
    totalResults: data.total_results || 0,
  }
}

export const getGenres = async (mediaType, signal) => {
  const data = await fetchJson(
    `${BASE_URL}/genre/${mediaType}/list?api_key=${API_KEY}`,
    signal,
  )
  return data.genres || []
}

export const getMediaList = async ({
  mediaType = "movie",
  page = 1,
  category = "popular",
  genreId = "",
  year = "",
  signal,
} = {}) => {
  const params = new URLSearchParams({
    api_key: API_KEY,
    page: String(page),
  })

  if (genreId || year) {
    params.set("sort_by", categoryToSort(mediaType, category))
    if (genreId) params.set("with_genres", String(genreId))
    if (year) {
      if (mediaType === "movie") params.set("primary_release_year", String(year))
      else params.set("first_air_date_year", String(year))
    }
    if (category === "top_rated") params.set("vote_count.gte", "100")

    const data = await fetchJson(
      `${BASE_URL}/discover/${mediaType}?${params}`,
      signal,
    )
    return buildPageResult(data)
  }

  const path = categoryPath(mediaType, category)
  const data = await fetchJson(`${BASE_URL}/${path}?${params}`, signal)
  return buildPageResult(data)
}

export const searchMedia = async ({
  mediaType = "movie",
  query,
  page = 1,
  signal,
} = {}) => {
  const params = new URLSearchParams({
    api_key: API_KEY,
    query,
    page: String(page),
  })
  const data = await fetchJson(
    `${BASE_URL}/search/${mediaType}?${params}`,
    signal,
  )
  return buildPageResult(data)
}

export const getMediaDetails = async ({
  mediaType = "movie",
  id,
  signal,
} = {}) => {
  const params = new URLSearchParams({
    api_key: API_KEY,
    append_to_response: "credits",
  })
  return fetchJson(`${BASE_URL}/${mediaType}/${id}?${params}`, signal)
}

/** @deprecated Prefer getMediaList — kept for compatibility */
export const getMovieList = async (signal, page = 1) => {
  const data = await getMediaList({ mediaType: "movie", page, signal })
  return data.results
}

/** @deprecated Prefer searchMedia */
export const searchMovie = async (query, page = 1) => {
  const data = await searchMedia({ mediaType: "movie", query, page })
  return data.results
}

/** @deprecated Prefer getMediaList */
export const getTvList = async (signal, page = 1) => {
  const data = await getMediaList({ mediaType: "tv", page, signal })
  return data.results
}

/** @deprecated Prefer searchMedia */
export const searchTv = async (query, page = 1) => {
  const data = await searchMedia({ mediaType: "tv", query, page })
  return data.results
}

function categoryPath(mediaType, category) {
  const moviePaths = {
    popular: "movie/popular",
    top_rated: "movie/top_rated",
    now_playing: "movie/now_playing",
    upcoming: "movie/upcoming",
  }
  const tvPaths = {
    popular: "tv/popular",
    top_rated: "tv/top_rated",
    on_the_air: "tv/on_the_air",
    airing_today: "tv/airing_today",
  }
  const paths = mediaType === "movie" ? moviePaths : tvPaths
  return paths[category] || paths.popular
}

function categoryToSort(mediaType, category) {
  if (category === "top_rated") return "vote_average.desc"
  if (category === "upcoming" || category === "on_the_air") {
    return mediaType === "movie"
      ? "primary_release_date.desc"
      : "first_air_date.desc"
  }
  if (category === "now_playing" || category === "airing_today") {
    return mediaType === "movie"
      ? "primary_release_date.desc"
      : "first_air_date.desc"
  }
  return "popularity.desc"
}
