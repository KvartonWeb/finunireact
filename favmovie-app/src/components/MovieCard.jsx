import { memo, useState, useCallback } from "react"
import { useMovieActions } from "../contexts/MovieContext"
import { BookmarkIcon } from '@heroicons/react/24/outline'
import { BookmarkSlashIcon } from '@heroicons/react/24/solid'
import MediaDetailModal from "./MediaDetailModal"

function formatReleaseDate(dateStr) {
    if (!dateStr) return "Date TBA"
    const date = new Date(`${dateStr}T00:00:00`)
    if (Number.isNaN(date.getTime())) return dateStr
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    })
}

function MovieCard({ movie, compact = false, favorite = false }) {
    const { addToFavorites, removeFromFavorites } = useMovieActions()
    const [detailsOpen, setDetailsOpen] = useState(false)
    const title = movie.title || movie.name
    const releaseDate = movie.release_date || movie.first_air_date
    const description = movie.description || movie.overview || "No description available."
    const posterSize = compact ? "w185" : "w342"
    const releaseLabel = formatReleaseDate(releaseDate)

    function onFavoriteButton(e) {
        e.preventDefault()
        e.stopPropagation()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites({ ...movie, title, release_date: releaseDate })
    }

    const openDetails = useCallback(() => setDetailsOpen(true), [])
    const closeDetails = useCallback(() => setDetailsOpen(false), [])

    function onToggleFavorite() {
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites({ ...movie, title, release_date: releaseDate })
    }

    function onCardKeyDown(e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            openDetails()
        }
    }

    return (
        <>
            <div
                className={`movie-card ${compact ? "movie-card-compact" : ""}`}
                role="button"
                tabIndex={0}
                onClick={openDetails}
                onKeyDown={onCardKeyDown}
                aria-label={`View details for ${title}`}
            >
                <div className="movie-poster">
                    <img
                        src={`https://image.tmdb.org/t/p/${posterSize}${movie.poster_path}`}
                        alt={title}
                        className="movie-image"
                        loading="lazy"
                        decoding="async"
                    />
                    <div className={`movie-overlay ${compact ? "movie-overlay-always" : ""}`}>
                        <button
                            type="button"
                            className={`favorite-btn ${favorite ? "active": ""}`}
                            onClick={onFavoriteButton}
                            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                        >
                            {favorite
                                ? <BookmarkSlashIcon className="size-6 text-blue-500" />
                                : <BookmarkIcon className="size-6 text-blue-500" />}
                        </button>
                    </div>
                </div>
                <div className="movie-info">
                    <div className="movie-info-header">
                        <h3 className="movie-title">{title}</h3>
                        <time className="movie-redate" dateTime={releaseDate || undefined}>
                            {releaseLabel}
                        </time>
                    </div>
                    <p className="movie-desc">{description}</p>
                </div>
            </div>

            {detailsOpen && (
                <MediaDetailModal
                    movie={movie}
                    favorite={favorite}
                    onClose={closeDetails}
                    onToggleFavorite={onToggleFavorite}
                />
            )}
        </>
    )
}

export default memo(MovieCard)
