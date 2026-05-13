import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';

const BooksTable = ({ books }) => {
  return (
   <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-slate-100">
                     <tr>
                       <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                         #
                       </th>
                       <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                         Title
                       </th>
                       <th className="hidden md:table-cell px-6 py-4 text-sm font-semibold text-slate-600">
                         Author
                       </th>
                       <th className="hidden lg:table-cell px-6 py-4 text-sm font-semibold text-slate-600">
                         Publish Year
                       </th>
                       <th className="px-6 py-4 text-sm font-semibold text-slate-600 text-center">
                         Actions
                       </th>
                     </tr>
                   </thead>
   
                   <tbody>
                     {books.map((book, index) => (
                       <tr
                         key={book._id}
                         className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
                       >
                         <td className="px-6 py-4 text-slate-600">
                           {index + 1}
                         </td>
   
                         <td className="px-6 py-4">
                           <p className="font-semibold text-slate-800">
                             {book.title}
                           </p>
                         </td>
   
                         <td className="hidden md:table-cell px-6 py-4 text-slate-600">
                           {book.author}
                         </td>
   
                         <td className="hidden lg:table-cell px-6 py-4 text-slate-600">
                           {book.publishYear}
                         </td>
   
                         <td className="px-6 py-4">
                           <div className="flex items-center justify-center gap-2">
                             <Link
                               to={`/books/details/${book._id}`}
                               className="
                                 p-2 rounded-lg
                                 bg-emerald-50 text-emerald-600
                                 hover:bg-emerald-100
                                 transition
                               "
                               title="View Details"
                             >
                               <BsInfoCircle className="text-xl" />
                             </Link>
   
                             <Link
                               to={`/books/edit/${book._id}`}
                               className="
                                 p-2 rounded-lg
                                 bg-amber-50 text-amber-600
                                 hover:bg-amber-100
                                 transition
                               "
                               title="Edit Book"
                             >
                               <AiOutlineEdit className="text-xl" />
                             </Link>
   
                             <Link
                               to={`/books/delete/${book._id}`}
                               className="
                                 p-2 rounded-lg
                                 bg-red-50 text-red-600
                                 hover:bg-red-100
                                 transition
                               "
                               title="Delete Book"
                             >
                               <MdOutlineDelete className="text-xl" />
                             </Link>
                           </div>
                         </td>
                       </tr>
                     ))}
   
                     {books.length === 0 && (
                       <tr>
                         <td
                           colSpan="5"
                           className="text-center py-12 text-slate-500"
                         >
                           No books found.
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
  );
};

export default BooksTable;