function MovieCard({movie}){

    function onFavoriteButton{
        alert("Clicked")
    }

    return <div className="movie-card">
        <div className="movie-poster">
            <img src="{movie.url}" alt="{movie.title}" className="movie-image" />
            <div className="movie-overlay">
                <button className="favorite-btn" onClick={onFavoriteButton}>
                    NEEDS ICONS
                </button>
            </div>
        </div>
    </div>

}