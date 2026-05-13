import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MdSave } from "react-icons/md";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const EditBooks = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((res) => {
        setAuthor(res.data.author);
        setTitle(res.data.title);
        setPublishYear(res.data.publishYear);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert("Failed to fetch book details. Please try again.");
      });
  }, [id]);

  const handleEditBook = () => {
    const newBook = { title, author, publishYear };

    setLoading(true);

    axios
      .put(`http://localhost:5000/books/${id}`, newBook)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert("Failed to save book. Please try again.");
      });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6">
      <BackButton />

      <h1 className="text-3xl sm:text-4xl font-bold  text-white mt-6 mb-8">
        Edit a Book
      </h1>

      {loading && <Spinner size="lg" />}

      {/* Glass Card */}
      <div
        className="
          max-w-3xl mx-auto
          bg-white/85
          backdrop-blur-xl
          border border-white/30
          shadow-2xl
          rounded-3xl
          p-6 sm:p-8
        "
      >
        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Book Title
            </label>
            <input
              type="text"
              placeholder="Enter book title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="
                w-full px-4 py-3
                border border-slate-300
                rounded-xl
                outline-none
                focus:ring-2 focus:ring-sky-500
                focus:border-sky-500
                transition
              "
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Author Name
            </label>
            <input
              type="text"
              placeholder="Enter author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="
                w-full px-4 py-3
                border border-slate-300
                rounded-xl
                outline-none
                focus:ring-2 focus:ring-sky-500
                focus:border-sky-500
                transition
              "
            />
          </div>

          {/* Publish Year */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Publish Year
            </label>
            <input
              type="number"
              placeholder="e.g. 2024"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
              className="
                w-full px-4 py-3
                border border-slate-300
                rounded-xl
                outline-none
                focus:ring-2 focus:ring-sky-500
                focus:border-sky-500
                transition
              "
            />
          </div>

          {/* Save Button */}
          <button
            type="button"
            onClick={handleEditBook}
            disabled={loading}
            className="
              w-full
              flex items-center justify-center gap-2
              bg-sky-600 text-white
              py-3 px-6
              rounded-xl
              font-semibold
              shadow-md
              hover:bg-sky-700
              hover:shadow-lg
              hover:-translate-y-0.5
              disabled:opacity-50
              disabled:cursor-not-allowed
              transition-all duration-200
            "
          >
            <MdSave className="text-xl" />
            {loading ? "Saving..." : "Save Book"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditBooks;
