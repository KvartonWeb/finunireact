import { createContext, useState, useContext, useEffect, useCallback, useMemo } from "react";

const MovieStateContext = createContext()
const MovieActionsContext = createContext()

export const useMovieContext = () => {
    const state = useContext(MovieStateContext)
    const actions = useContext(MovieActionsContext)
    if (!state || !actions) {
        throw new Error("useMovieContext must be used within MovieProvider")
    }
    return { ...state, ...actions }
}

export const useMovieActions = () => {
    const actions = useContext(MovieActionsContext)
    if (!actions) {
        throw new Error("useMovieActions must be used within MovieProvider")
    }
    return actions
}

export const useMovieFavoriteIds = () => {
    const state = useContext(MovieStateContext)
    if (!state) {
        throw new Error("useMovieFavoriteIds must be used within MovieProvider")
    }
    return state.favoriteIds
}

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState(() => {
        const storedFavs = localStorage.getItem("favorites")

        if (!storedFavs) return []

        try {
            return JSON.parse(storedFavs)
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = useCallback((movie) => {
        setFavorites(prev => {
            if (prev.some(item => item.id === movie.id)) return prev
            return [...prev, movie]
        })
    }, [])

    const removeFromFavorites = useCallback((movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }, [])

    const isFavorite = useCallback((movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }, [favorites])

    const favoriteIds = useMemo(
        () => new Set(favorites.map(movie => movie.id)),
        [favorites]
    )

    const state = useMemo(() => ({
        favorites,
        favoriteIds,
        isFavorite
    }), [favorites, favoriteIds, isFavorite])

    const actions = useMemo(() => ({
        addToFavorites,
        removeFromFavorites
    }), [addToFavorites, removeFromFavorites])

    return (
        <MovieStateContext.Provider value={state}>
            <MovieActionsContext.Provider value={actions}>
                {children}
            </MovieActionsContext.Provider>
        </MovieStateContext.Provider>
    )
}
