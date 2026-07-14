import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { XMarkIcon, BookmarkIcon } from "@heroicons/react/24/outline"
import { BookmarkSlashIcon, StarIcon } from "@heroicons/react/24/solid"
import { getMediaDetails } from "../services/api"

function formatDate(dateStr) {
  if (!dateStr) return "TBA"
  const d = new Date(dateStr + "T00:00:00")
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function formatRuntime(mins) {
  if (!mins) return null
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (!h) return m + "m"
  return m ? h + "h " + m + "m" : h + "h"
}

function money(amount) {
  if (!amount) return null
  return "$" + amount.toLocaleString("en-US")
}

function MediaDetailModal({ movie, favorite = false, onClose, onToggleFavorite }) {
  const mediaType = movie.name ? "tv" : "movie"
  const [details, setDetails] = useState(movie)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  useEffect(() => {
    const controller = new AbortController()

    getMediaDetails({ mediaType, id: movie.id, signal: controller.signal })
      .then((data) => setDetails(data))
      .catch((err) => {
        if (err.name === "AbortError") return
        console.log(err)
        setError("Couldn’t load full details")
        setDetails(movie)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [mediaType, movie])

  const title = details.title || details.name
  const date = details.release_date || details.first_air_date
  const overview = details.overview || "No overview available."
  const rating =
    typeof details.vote_average === "number"
      ? details.vote_average.toFixed(1)
      : null
  const backdrop = details.backdrop_path || details.poster_path
  const poster = details.poster_path
  const genres = (details.genres || []).map((g) => g.name)
  const runtime =
    formatRuntime(details.runtime) ||
    formatRuntime(details.episode_run_time?.[0])

  const cast = details.credits?.cast?.slice(0, 8) || []
  const directors = (details.credits?.crew || [])
    .filter((p) => p.job === "Director")
    .map((p) => p.name)
  const director = [...new Set(directors)].join(", ") || null
  const creators = (details.created_by || []).map((c) => c.name).join(", ") || null
  const networks = (details.networks || []).map((n) => n.name).join(", ") || null

  const heroStyle = backdrop
    ? {
        backgroundImage: `linear-gradient(0deg, #141414 0%, rgba(20,20,20,0.55) 45%, rgba(20,20,20,0.15) 100%), url(https://image.tmdb.org/t/p/w1280${backdrop})`,
      }
    : undefined

  return createPortal(
    <div className="media-modal-backdrop" onClick={onClose}>
      <div
        className="media-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="media-modal-close"
          onClick={onClose}
        >
          <XMarkIcon className="size-6" />
        </button>

        <div className="media-modal-hero" style={heroStyle} />

        <div className="media-modal-body">
          {poster && (
            <img
              className="media-modal-poster"
              src={`https://image.tmdb.org/t/p/w342${poster}`}
              alt=""
            />
          )}

          <div className="media-modal-content">
            <p className="media-modal-type">
              {mediaType === "tv" ? "TV Show" : "Movie"}
            </p>
            <h2 className="media-modal-title">{title}</h2>
            {details.tagline && (
              <p className="media-modal-tagline">{details.tagline}</p>
            )}

            <div className="media-modal-meta">
              <span>{formatDate(date)}</span>
              {rating && (
                <span className="media-modal-rating">
                  <StarIcon className="size-4" />
                  {rating}
                  {details.vote_count
                    ? ` (${details.vote_count.toLocaleString()})`
                    : ""}
                </span>
              )}
              {runtime && <span>{runtime}</span>}
              {details.status && (
                <span className="media-modal-status">{details.status}</span>
              )}
            </div>

            {genres.length > 0 && (
              <div className="media-modal-genres">
                {genres.map((g) => (
                  <span key={g} className="media-modal-genre">
                    {g}
                  </span>
                ))}
              </div>
            )}

            <h3 className="media-modal-section-label">Overview</h3>
            <p className="media-modal-overview">{overview}</p>

            {loading && (
              <p className="media-modal-loading">Loading more details...</p>
            )}
            {error && <p className="media-modal-error">{error}</p>}

            {!loading && (director || creators || networks || details.number_of_seasons || details.number_of_episodes || details.budget || details.revenue) && (
              <>
                <h3 className="media-modal-section-label">Details</h3>
                <dl className="media-modal-details">
                  {director && (
                    <div className="media-modal-detail">
                      <dt>Director</dt>
                      <dd>{director}</dd>
                    </div>
                  )}
                  {creators && (
                    <div className="media-modal-detail">
                      <dt>Created by</dt>
                      <dd>{creators}</dd>
                    </div>
                  )}
                  {networks && (
                    <div className="media-modal-detail">
                      <dt>Networks</dt>
                      <dd>{networks}</dd>
                    </div>
                  )}
                  {details.number_of_seasons > 0 && (
                    <div className="media-modal-detail">
                      <dt>Seasons</dt>
                      <dd>{details.number_of_seasons}</dd>
                    </div>
                  )}
                  {details.number_of_episodes > 0 && (
                    <div className="media-modal-detail">
                      <dt>Episodes</dt>
                      <dd>{details.number_of_episodes}</dd>
                    </div>
                  )}
                  {!!details.budget && (
                    <div className="media-modal-detail">
                      <dt>Budget</dt>
                      <dd>{money(details.budget)}</dd>
                    </div>
                  )}
                  {!!details.revenue && (
                    <div className="media-modal-detail">
                      <dt>Revenue</dt>
                      <dd>{money(details.revenue)}</dd>
                    </div>
                  )}
                </dl>
              </>
            )}

            {!loading && cast.length > 0 && (
              <>
                <h3 className="media-modal-section-label">Cast</h3>
                <ul className="media-modal-cast">
                  {cast.map((person) => (
                    <li key={person.id} className="media-modal-cast-item">
                      {person.profile_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                          alt=""
                          className="media-modal-cast-photo"
                          loading="lazy"
                        />
                      ) : (
                        <div className="media-modal-cast-photo media-modal-cast-photo-empty" />
                      )}
                      <div className="media-modal-cast-text">
                        <p className="media-modal-cast-name">{person.name}</p>
                        {person.character && (
                          <p className="media-modal-cast-role">{person.character}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <button
              type="button"
              className={`media-modal-favorite ${favorite ? "active" : ""}`}
              onClick={onToggleFavorite}
            >
              {favorite ? (
                <>
                  <BookmarkSlashIcon className="size-5" />
                  Remove from Favorites
                </>
              ) : (
                <>
                  <BookmarkIcon className="size-5" />
                  Add to Favorites
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default MediaDetailModal
