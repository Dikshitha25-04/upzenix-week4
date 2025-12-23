import { useContext, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieForm from "../components/MovieForm";
import Notification from "../components/Notification";

export default function Movies() {
  const { movies, setMovies } = useContext(MovieContext);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notif, setNotif] = useState(null);

  // filters
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");

  // pagination
  const [page, setPage] = useState(1);
  const perPage = 3;

  // SAVE MOVIE (ADD / EDIT)
  const saveMovie = (movie) => {
    if (editing) {
      setMovies(
        movies.map((m) =>
          m.id === editing.id ? { ...movie, id: editing.id } : m
        )
      );
      setNotif("Movie updated successfully ✅");
    } else {
      setMovies([...movies, { ...movie, id: Date.now() }]);
      setNotif("Movie added successfully 🎬");
    }
    setShowForm(false);
    setEditing(null);
    setTimeout(() => setNotif(null), 2000);
  };

  // FILTER LOGIC
  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) &&
      m.genre.toLowerCase().includes(genreFilter.toLowerCase())
  );

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredMovies.length / perPage);
  const paginatedMovies = filteredMovies.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">🎬 Movies Management</h2>

      {/* FILTERS + ADD BUTTON */}
      <div className="flex flex-wrap gap-4 justify-between mb-4">
        <div className="flex gap-2">
          <input
            className="p-2 border rounded"
            placeholder="Search by title"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <input
            className="p-2 border rounded"
            placeholder="Filter by genre"
            value={genreFilter}
            onChange={(e) => {
              setGenreFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Movie
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Genre</th>
              <th className="p-3 text-left">Duration</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedMovies.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No movies found 🎥
                </td>
              </tr>
            ) : (
              paginatedMovies.map((m) => (
                <tr
                  key={m.id}
                  className="border-t hover:bg-yellow-50 dark:hover:bg-gray-700"
                >
                  <td className="p-3">{m.title}</td>
                  <td className="p-3">{m.genre}</td>
                  <td className="p-3">{m.duration} min</td>
                  <td className="p-3">{m.rating}</td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setEditing(m);
                        setShowForm(true);
                      }}
                      className="text-blue-500"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION CONTROLS */}
      <div className="flex justify-center gap-4 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="font-medium">
          Page {page} of {totalPages || 1}
        </span>

        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
          className="px-4 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {showForm && (
        <MovieForm
          initial={editing}
          onSave={saveMovie}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      {/* NOTIFICATION */}
      {notif && <Notification message={notif} />}
    </>
  );
}
