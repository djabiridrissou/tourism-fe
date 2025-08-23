import { PaginationInfo } from '@/helpers/typeDef';
import { ChevronLeft, ChevronRight } from 'lucide-react';


interface Props extends PaginationInfo { onPageChange: (p: number) => void }

export const Pagination: React.FC<Props> = ({ currentPage, totalPages, onPageChange }) => (
  <nav className="flex justify-center items-center gap-2 py-3">
    <button
      disabled={currentPage === 1}
      onClick={() => onPageChange(currentPage - 1)}
      className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50"
    >
      <ChevronLeft size={18} />
    </button>

    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
      const p = totalPages <= 5 ? i + 1 : Math.max(1, currentPage - 2 + i);
      return (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 text-sm rounded-md ${currentPage === p ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100'}`}
        >
          {p}
        </button>
      );
    })}

    <button
      disabled={currentPage === totalPages}
      onClick={() => onPageChange(currentPage + 1)}
      className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50"
    >
      <ChevronRight size={18} />
    </button>
  </nav>
);