import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";

const Pagination = ({ page, setPage, totalPages }) => {
  const getPages = () => {
    const pages = [];
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, page + 2);

    if (page <= 3) {
      end = Math.min(5, totalPages);
    }

    if (page >= totalPages - 2) {
      start = Math.max(1, totalPages - 4);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <div className="flex items-center justify-center gap-2 mt-6 p-2">

      {/* Left Arrow */}
      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        disabled={page === 1}
        className="p-2 rounded-md border hover:bg-slate-100 disabled:opacity-40"
      >
        <MdOutlineKeyboardArrowLeft className="text-xl" />
      </button>

      {/* First page */}
      {pages[0] > 1 && (
        <>
          <button
            onClick={() => setPage(1)}
            className="px-3 py-1 border rounded-md text-sm hover:bg-slate-100"
          >
            1
          </button>

          {pages[0] > 2 && <span className="px-2">...</span>}
        </>
      )}

      {/* Pages */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-1 border rounded-md text-sm transition
            ${
              page === p
                ? "bg-blue-600 text-white border-blue-600"
                : "hover:bg-slate-100"
            }
          `}
        >
          {p}
        </button>
      ))}

      {/* Last page */}
      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className="px-2">...</span>
          )}

          <button
            onClick={() => setPage(totalPages)}
            className="px-3 py-1 border rounded-md text-sm hover:bg-slate-100"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Right Arrow */}
      <button
        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
        className="p-2 rounded-md border hover:bg-slate-100 disabled:opacity-40"
      >
        <MdOutlineKeyboardArrowRight className="text-xl" />
      </button>
    </div>
  );
};

export default Pagination;