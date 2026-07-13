function MovieCard({movie}){

    function onFavoriteButton() {
        alert("Clicked")
    }

    return <div className="movie-card">
        <div className="movie-poster">
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="movie-image"
            />
            <div className="movie-overlay">
                <button className="favorite-btn" onClick={onFavoriteButton}>
                    NEEDS ICONS
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-redate">{movie.release_date?.split("-")[0]}</p>
            <p className="movie-desc">{movie.description}</p>
        </div>
    </div>

}


export default MovieCard