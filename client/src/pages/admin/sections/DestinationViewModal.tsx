import { Destination } from '@/helpers/typeDef';
import { X, MapPin } from 'lucide-react';


interface Props { dest: Destination; onClose: () => void }
export const DestinationViewModal: React.FC<Props> = ({ dest, onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h2 className="text-xl font-bold">{dest.country} – {dest.region}</h2>
        <button onClick={onClose}><X /></button>
      </header>
      <div className="p-4 space-y-4">
        <img
          src={`${import.meta.env.VITE_PUBLIC_SERVER_URI}${dest.imageUrl}`}
          alt={dest.country}
          className="w-full h-64 object-cover rounded"
        />
        <p className="text-gray-700">{dest.description}</p>
        {dest.coordinates && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} /> {dest.coordinates.lat}, {dest.coordinates.lng}
          </div>
        )}
      </div>
    </div>
  </div>
);