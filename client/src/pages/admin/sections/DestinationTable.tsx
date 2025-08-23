
import { Destination } from '@/helpers/typeDef';
import { DestinationRow } from './DestinationRow';

interface Props {
  destinations: Destination[];
  onView: (dest: Destination) => void;
  onEdit: (dest: Destination) => void;
  onDelete: (dest: Destination) => void;
}
export const DestinationTable: React.FC<Props> = ({ destinations, onView, onEdit, onDelete }) => (
  <div className="overflow-x-auto bg-white rounded shadow">
    <table className="w-full">
      <thead className="bg-gray-50 text-xs uppercase text-gray-500">
        <tr>
          <th className="p-3 text-left">Image</th>
          <th className="p-3 text-left">Destination</th>
          <th className="p-3 text-left">Description</th>
          <th className="p-3 text-left">Attractions</th>
          <th className="p-3 text-left">Créé le</th>
          <th className="p-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {destinations.map((d) => (
          <DestinationRow
            key={d._id}
            dest={d}
            onView={() => onView(d)}
            onEdit={() => onEdit(d)}
            onDelete={() => onDelete(d)}
          />
        ))}
      </tbody>
    </table>
  </div>
);