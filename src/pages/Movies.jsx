import { useEffect, useState } from "react";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const mockData = [
    {
      id: 1,
      movieName: "Inception",
      description: "Mind-bending thriller",
      runTimeInHrs: 2,
      posterUrl: "https://c7.alamy.com/comp/2JH2PWB/movie-poster-inception-2010-2JH2PWB.jpg",
      genres: ["Sci-Fi", "Thriller"]
    },
    {
      id: 2,
      movieName: "Interstellar",
      description: "Space exploration",
      runTimeInHrs: 3,
      posterUrl: "https://m.media-amazon.com/images/I/81kz06oSUeL._AC_SY879_.jpg",
      genres: ["Sci-Fi", "Drama"]
    }
  ];

  setMovies(mockData);
  setLoading(false);
}, []);

//   useEffect(() => {
//     fetch("http://localhost:8080/api/movies") // your backend endpoint
//       .then(res => res.json())
//       .then(data => setMovies(data)) // map backend array into state
//       .catch(err => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

  if (loading) return <div>Loading...</div>;
  if (movies.length === 0) return <div>No movies found</div>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
      {movies.map(movie => (
        <div key={movie.id} style={{ border: "1px solid gray", borderRadius: "8px", overflow: "hidden" }}>
          <img src={movie.posterUrl} alt={movie.movieName} style={{ width: "100%", height: "250px", objectFit: "cover" }} />
          <div style={{ padding: "10px" }}>
            <h2>{movie.movieName}</h2>
            <p>{movie.description}</p>
            <p><strong>Runtime:</strong> {movie.runTimeInHrs} hrs</p>
            <p><strong>Genres:</strong> {movie.genres.join(", ")}</p>
          </div>
        </div>
      ))}
    </div>
  );
}