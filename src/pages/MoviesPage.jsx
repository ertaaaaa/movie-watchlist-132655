import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'

function MoviesPage() {
    const [movies, setMovies] = useState(initialMovies)

    const [newMovie, setNewMovie] = useState({
        title: '',
        director: '',
        genre: '',
        watched: false
    })

    const addMovie = () => {
        if (!newMovie.title || !newMovie.director) {
            alert('Title and Director are required')
            return
        }

        setMovies([...movies, { id: Date.now(), ...newMovie }])

        setNewMovie({
            title: '',
            director: '',
            genre: '',
            watched: false
        })
    }

    const toggleWatched = (id) => {
        setMovies(
            movies.map(movie =>
                movie.id === id
                    ? { ...movie, watched: !movie.watched }
                    : movie
            )
        )
    }

    const deleteMovie = (id) => {
        setMovies(movies.filter(movie => movie.id !== id))
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Movies</h1>

            <div className="space-y-3 mb-8">
                <input
                    placeholder="Title"
                    value={newMovie.title}
                    onChange={(e) =>
                        setNewMovie({ ...newMovie, title: e.target.value })
                    }
                    className="border p-2 w-full"
                />

                <input
                    placeholder="Director"
                    value={newMovie.director}
                    onChange={(e) =>
                        setNewMovie({ ...newMovie, director: e.target.value })
                    }
                    className="border p-2 w-full"
                />

                <input
                    placeholder="Genre"
                    value={newMovie.genre}
                    onChange={(e) =>
                        setNewMovie({ ...newMovie, genre: e.target.value })
                    }
                    className="border p-2 w-full"
                />

                <label>
                    <input
                        type="checkbox"
                        checked={newMovie.watched}
                        onChange={(e) =>
                            setNewMovie({ ...newMovie, watched: e.target.checked })
                        }
                    />
                    Watched
                </label>

                <button
                    onClick={addMovie}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Add Movie
                </button>
            </div>

            {movies.map(movie => (
                <div key={movie.id} className="border p-4 mb-4 rounded">
                    <h2>{movie.title}</h2>
                    <p>Director: {movie.director}</p>
                    <p>Genre: {movie.genre}</p>
                    <p>Watched: {movie.watched ? 'Yes' : 'No'}</p>

                    <button
                        onClick={() => toggleWatched(movie.id)}
                        className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                    >
                        Toggle
                    </button>

                    <button
                        onClick={() => deleteMovie(movie.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    )
}

export default MoviesPage