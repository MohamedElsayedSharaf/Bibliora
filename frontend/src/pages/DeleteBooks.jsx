import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import { MdDelete } from "react-icons/md";

const DeleteBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    setDeleting(true);

    axios
      .delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        setDeleting(false);
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setDeleting(false);
        alert("Failed to delete book");
      });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6">
      <BackButton />

      <h1 className="text-3xl sm:text-4xl font-bold text-white mt-6 mb-8">
        Delete Book
      </h1>

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <div
          className="
            max-w-2xl mx-auto
            bg-white/85
            backdrop-blur-xl
            border border-white/30
            shadow-2xl
            rounded-3xl
            p-6 sm:p-8
            text-center
          "
        >
          {/* Warning Icon */}
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-red-100 text-red-600">
              <MdDelete className="text-4xl" />
            </div>
          </div>

          {/* Message */}
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Are you sure you want to delete this book?
          </h2>

          <p className="text-slate-600 mb-6">
            <span className="font-semibold">{book.title}</span> will be
            permanently removed.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="
                flex items-center justify-center gap-2
                bg-red-600 text-white
                px-6 py-3
                rounded-xl
                font-semibold
                shadow-md
                hover:bg-red-700
                hover:shadow-lg
                transition-all
                disabled:opacity-50
              "
            >
              {deleting ? "Deleting..." : "Yes, Delete"}
            </button>

            <button
              onClick={() => navigate("/")}
              className="
                px-6 py-3
                rounded-xl
                font-semibold
                bg-slate-200 text-slate-700
                hover:bg-slate-300
                transition
              "
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteBook;
