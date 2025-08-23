import { Destination } from '@/helpers/typeDef';
import { Eye, Edit, Trash2 } from 'lucide-react';

interface Props {
  dest: Destination;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
export const DestinationRow: React.FC<Props> = ({ dest, onView, onEdit, onDelete }) => (
  <tr className="hover:bg-gray-50">
    <td className="p-3">
      <img
        src={`${import.meta.env.VITE_PUBLIC_SERVER_URI}${dest.imageUrl}`}
        alt={dest.country}
        className="w-12 h-12 rounded object-cover"
      />
    </td>
    <td className="p-3 text-sm font-medium">{dest.country}</td>
    <td className="p-3 text-sm text-gray-600 truncate max-w-xs">{dest.description}</td>
    <td className="p-3">
      <div className="flex gap-1 flex-wrap">
        {dest.topAttractions.slice(0, 2).map((t) => (
          <span key={t} className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
            {t}
          </span>
        ))}
      </div>
    </td>
    <td className="p-3 text-sm">{new Date(dest.createdAt).toLocaleDateString('fr-FR')}</td>
    <td className="p-3 flex gap-2 justify-end">
      <button onClick={onView} className="text-indigo-600 hover:text-indigo-800"><Eye size={16} /></button>
      <button onClick={onEdit} className="text-gray-600 hover:text-gray-800"><Edit size={16} /></button>
      <button onClick={onDelete} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
    </td>
  </tr>
);