import React from "react"
import { useSelector } from "react-redux"

export default function MovieSlider() {
    const movies = useSelector((state) => state.movies.items)
    const firstFive = movies.slice(0, 5)

    if (firstFive.length === 0) return null

    return (
  <div className="container my-12">
    <h2 className="text-center text-4xl font-extrabold mb-8 text-blue-600 tracking-wide drop-shadow-md">
      🎥 Top 5 Movies
    </h2>

    <div
      id="movieCarousel"
      className="carousel slide rounded-3xl overflow-hidden shadow-2xl"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        {firstFive.map((movie, index) => (
          <div
            key={movie.id}
            className={`carousel-item relative ${index === 0 ? "active" : ""}`}
          >
            {/* Movie image background */}
            <img
              src={`https://image.tmdb.org/t/p/w1280/${movie.backdrop_path || movie.poster_path}`}
              className="d-block w-100 object-cover brightness-75 transition-transform duration-500 hover:scale-105"
              alt={movie.title || movie.name}
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            {/* Movie info overlay */}
            <div className="absolute bottom-10 left-10 text-white max-w-2xl">
              <h5 className="text-3xl font-bold mb-3 drop-shadow-lg">
                {movie.title || movie.name}
              </h5>
              <p className="text-lg text-gray-200 leading-relaxed drop-shadow-sm">
                {movie.overview?.slice(0, 120)}...
              </p>

              {/* View details button */}
              <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md transition-all duration-300">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel navigation buttons */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#movieCarousel"
        data-bs-slide="prev"
      >
        <span
          className="carousel-control-prev-icon bg-black/50 rounded-full p-3"
          aria-hidden="true"
        />
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#movieCarousel"
        data-bs-slide="next"
      >
        <span
          className="carousel-control-next-icon bg-black/50 rounded-full p-3"
          aria-hidden="true"
        />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </div>
);

}
