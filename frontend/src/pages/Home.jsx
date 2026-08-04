import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import { BsInfoCircle } from "react-icons/bs";
import { AiOutlineEdit } from "react-icons/ai";
import {
  MdOutlineAddBox,
  MdOutlineDelete,
  MdMenuBook,
} from "react-icons/md";
import BooksTable from "../components/Home/BooksTable";
import Pagination from "../components/Home/Pagination";
import Navbar from "../components/Navbar";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/books?page=${page}&limit=5`)
      .then((res) => {
        setBooks(res.data.data);
        setTotalPages(res.data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [page]);

  return (
    <>
      <Navbar />
    <div className="px-4 sm:px-6 lg:px-8 py-8 ">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8 py-8 mx-auto bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 ">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-sky-100 text-sky-700">
              <MdMenuBook className="text-3xl" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Books Library</h1>
              <p className="text-slate-500 text-sm mt-1">
                Manage your book collection easily.
              </p>
            </div>
          </div>

          <Link
            to="/books/create"
            className="
              inline-flex items-center gap-2
              bg-sky-600 text-white
              px-5 py-3
              rounded-xl
              shadow-md
              hover:bg-sky-700
              hover:shadow-lg
              hover:-translate-y-0.5
              transition-all duration-200
              font-medium
            "
          >
            <MdOutlineAddBox className="text-2xl" />
            Add Book
          </Link>
        </div>

        {/* Content */}
        {loading ? (
          <Spinner size="lg" />
        ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            {/* Table Header Info */}
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-500">
                Total Books:{" "}
                <span className="font-semibold text-slate-700">
                  {books.length}
                </span>
              </p>
            </div>

            {/* Responsive Table */}
            <BooksTable books={books} />
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          </div>
        )}
      </div>
    </div>
     </>
  );
};

export default Home;