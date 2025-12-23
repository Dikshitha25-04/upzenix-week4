import { useState } from "react";

export default function MovieForm({ onSave, onClose, initial }) {
  const [form, setForm] = useState(
    initial || {
      title: "",
      genre: "",
      duration: "",
      rating: "",
    }
  );

  const [errors, setErrors] = useState({});

  // VALIDATION
  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Movie title is required";
    }

    if (!form.genre.trim()) {
      newErrors.genre = "Genre is required";
    }

    if (!form.duration) {
      newErrors.duration = "Duration is required";
    } else if (form.duration <= 0) {
      newErrors.duration = "Duration must be greater than 0";
    }

    if (!form.rating) {
      newErrors.rating = "Rating is required";
    } else if (form.rating < 1 || form.rating > 10) {
      newErrors.rating = "Rating must be between 1 and 10";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(form);
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: "" }); // clear error while typing
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-4">
          {initial ? "Edit Movie" : "Add Movie"}
        </h2>

        {/* TITLE */}
        <input
          className="w-full p-2 mb-1 border rounded"
          placeholder="Movie Title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        {errors.title && (
          <p className="text-red-500 text-sm mb-2">{errors.title}</p>
        )}

        {/* GENRE */}
        <input
          className="w-full p-2 mb-1 border rounded"
          placeholder="Genre"
          value={form.genre}
          onChange={(e) => handleChange("genre", e.target.value)}
        />
        {errors.genre && (
          <p className="text-red-500 text-sm mb-2">{errors.genre}</p>
        )}

        {/* DURATION */}
        <input
          type="number"
          className="w-full p-2 mb-1 border rounded"
          placeholder="Duration (minutes)"
          value={form.duration}
          onChange={(e) => handleChange("duration", e.target.value)}
        />
        {errors.duration && (
          <p className="text-red-500 text-sm mb-2">{errors.duration}</p>
        )}

        {/* RATING */}
        <input
          type="number"
          className="w-full p-2 mb-1 border rounded"
          placeholder="Rating (1–10)"
          value={form.rating}
          onChange={(e) => handleChange("rating", e.target.value)}
        />
        {errors.rating && (
          <p className="text-red-500 text-sm mb-4">{errors.rating}</p>
        )}

        {/* BUTTONS */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
