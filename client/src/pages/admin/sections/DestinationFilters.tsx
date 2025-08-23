import { Search, X } from 'lucide-react';

interface Props { searchTerm: string; setSearchTerm: (s: string) => void }
export const DestinationFilters: React.FC<Props> = ({ searchTerm, setSearchTerm }) => (
  <div className="flex space-x-2 items-center">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        placeholder="Rechercher..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10 pr-8 py-2 border rounded-md text-sm"
      />
      {searchTerm && (
        <button onClick={() => setSearchTerm('')} className="absolute right-2 top-1/2 -translate-y-1/2">
          <X size={14} />
        </button>
      )}
    </div>
  </div>
);