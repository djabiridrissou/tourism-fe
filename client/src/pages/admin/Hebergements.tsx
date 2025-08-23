import StatusBadge from "@/components/StatusBadge";
import { Accommodation } from "@/helpers/typeDef";
import Search from "antd/es/input/Search";
import { Edit, Eye, Filter, Plus, Star } from "lucide-react";
import { useState } from "react";

export const HebergementsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');



const accommodations: Accommodation[] = [
    {
        id: '1',
        name: 'Hôtel 2 Février',
        type: 'hotel',
        location: 'Lomé Centre',
        region: 'Maritime',
        rating: 4.2,
        rooms: 45,
        pricePerNight: 35000,
        amenities: ['WiFi', 'Climatisation', 'Restaurant', 'Piscine'],
        status: 'actif',
        contact: { phone: '+228 22 21 20 16', email: 'hotel2fevrier@togo.tg' },
        image: ''
    },
    {
        id: '2',
        name: 'Auberge Cascade',
        type: 'auberge',
        location: 'Kpalimé',
        region: 'Plateaux',
        rating: 4.0,
        rooms: 12,
        pricePerNight: 18000,
        amenities: ['WiFi', 'Restaurant', 'Randonnée'],
        status: 'actif',
        contact: { phone: '+228 25 41 10 22', email: 'cascade@kpalime.tg' },
        image: ''
    },
    {
        id: '3',
        name: 'Camping Fazao',
        type: 'camping',
        location: 'Parc National Fazao',
        region: 'Centrale',
        rating: 3.8,
        rooms: 8,
        pricePerNight: 12000,
        amenities: ['Sanitaires', 'Feu de camp', 'Guide nature'],
        status: 'maintenance',
        contact: { phone: '+228 25 66 30 11', email: 'fazao@parcstogo.tg' },
        image: ''
    }
];
  
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hébergements</h1>
            <p className="text-gray-600">Gestion des hôtels, auberges et campings</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus size={18} />
            Ajouter hébergement
          </button>
        </div>
  
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un hébergement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter size={18} />
            Filtres
          </button>
        </div>
  
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hébergement</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Localisation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Chambres</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix/Nuit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {accommodations.map((acc) => (
                <tr key={acc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{acc.name}</div>
                      <div className="text-sm text-gray-600">{acc.contact.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize text-gray-900">{acc.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-gray-900">{acc.location}</div>
                      <div className="text-sm text-gray-600">{acc.region}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{acc.rooms}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {acc.pricePerNight.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-gray-900">{acc.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={acc.status} type="accommodation" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <Eye size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-green-600">
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };