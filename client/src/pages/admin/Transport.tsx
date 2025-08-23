import StatusBadge from "@/components/StatusBadge";
import { Bus, Car, Edit, Eye, Plane, Plus, Trash2, Users } from "lucide-react";

export const TransportPage: React.FC = () => {

    const transports: any[] = [
        {
            id: 'T001',
            type: 'bus',
            provider: 'SOTRAT',
            route: 'Lomé → Kpalimé',
            capacity: 45,
            pricePerPerson: 2500,
            duration: '2h30',
            amenities: ['Climatisation', 'WiFi'],
            status: 'disponible',
            nextDeparture: '2024-08-23 08:00'
        },
        {
            id: 'T002',
            type: 'voiture',
            provider: 'Togo Car Rental',
            route: 'Location avec chauffeur',
            capacity: 4,
            pricePerPerson: 25000,
            duration: 'À la journée',
            amenities: ['Climatisation', 'Chauffeur guide'],
            status: 'disponible',
            nextDeparture: 'Sur demande'
        }
    ];
    
    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Transport</h1>
                    <p className="text-gray-600">Gestion des moyens de transport</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus size={18} />
                    Ajouter transport
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center gap-2 mb-2">
                        <Bus className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-600">Bus</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                        {transports.filter(t => t.type === 'bus').length}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center gap-2 mb-2">
                        <Car className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-gray-600">Voitures</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                        {transports.filter(t => t.type === 'voiture').length}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center gap-2 mb-2">
                        <Plane className="w-5 h-5 text-purple-600" />
                        <span className="text-sm font-medium text-gray-600">Avions</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                        {transports.filter(t => t.type === 'avion').length}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center gap-2 mb-2">
                        <Users className="w-5 h-5 text-orange-600" />
                        <span className="text-sm font-medium text-gray-600">Capacité totale</span>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">
                        {transports.reduce((sum, t) => sum + t.capacity, 0)}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transport</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Itinéraire</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacité</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix/Personne</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durée</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prochain départ</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {transports.map((transport) => (
                            <tr key={transport.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div>
                                        <div className="font-semibold text-gray-900">{transport.provider}</div>
                                        <div className="text-sm text-gray-600">
                                            {transport.amenities.join(', ')}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        {transport.type === 'bus' && <Bus size={18} className="text-blue-600" />}
                                        {transport.type === 'voiture' && <Car size={18} className="text-green-600" />}
                                        {transport.type === 'avion' && <Plane size={18} className="text-purple-600" />}
                                        <span className="capitalize">{transport.type}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-900">{transport.route}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1">
                                        <Users size={16} className="text-gray-400" />
                                        <span>{transport.capacity}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-semibold text-gray-900">
                                    {transport.pricePerPerson.toLocaleString()} FCFA
                                </td>
                                <td className="px-6 py-4 text-gray-900">{transport.duration}</td>
                                <td className="px-6 py-4 text-gray-900">{transport.nextDeparture}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={transport.status} />
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1 text-gray-400 hover:text-blue-600">
                                            <Eye size={16} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-green-600">
                                            <Edit size={16} />
                                        </button>
                                        <button className="p-1 text-gray-400 hover:text-red-600">
                                            <Trash2 size={16} />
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