import { API_BASE_URL } from '../config.js';

function MovieCard({ movie }) {
  return (
    <div className="card">
      <img
        src={`${movie.posterUrl}`} alt={movie.movieName} />
        <div className="overlay">
              <h3>{movie.movieName}</h3>
              <p>{movie.description} </p>
            </div>
      </div>
  );
}

export default MovieCard;