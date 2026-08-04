/* eslint-disable react-hooks/static-components */
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const ShowBooks = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/books/${id}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const DetailRow = ({ label, value }) => (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-4 py-4 border-b border-slate-200 last:border-b-0">
      <span className="text-sm md:text-base font-semibold text-slate-500">
        {label}
      </span>
      <span className="text-sm md:text-base text-slate-800 wrap-break-words">
        {value || "N/A"}
      </span>
    </div>
  );

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6">
      <BackButton />

      <h1 className="text-3xl font-bold text-white my-6">
        Book Details
      </h1>

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-linear-to-r from-sky-600 to-blue-700 px-6 py-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white wrapbreak-words">
              {book.title}
            </h2>
            <p className="text-blue-100 mt-2 text-sm md:text-base">
              by {book.author}
            </p>
          </div>

          {/* Details */}
          <div className="p-4 sm:p-6 md:p-8">
            <DetailRow label="Book ID" value={book._id} />
            <DetailRow label="Title" value={book.title} />
            <DetailRow label="Author" value={book.author} />
            <DetailRow label="Publish Year" value={book.publishYear} />
            <DetailRow
              label="Created At"
              value={
                book.createdAt
                  ? new Date(book.createdAt).toLocaleString()
                  : "N/A"
              }
            />
            <DetailRow
              label="Last Updated"
              value={
                book.updatedAt
                  ? new Date(book.updatedAt).toLocaleString()
                  : "N/A"
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowBooks;