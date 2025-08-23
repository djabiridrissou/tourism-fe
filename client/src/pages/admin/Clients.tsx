import StatusBadge from "@/components/StatusBadge";
import { Client } from "@/helpers/typeDef";
import { Upload, Plus, Mail, Phone, Eye, Edit } from "lucide-react";

export const ClientsPage: React.FC = () => {

    const clients: Client[] = [
        {
            id: '1',
            firstName: 'Koffi',
            lastName: 'Mensah',
            email: 'koffi.mensah@email.tg',
            phone: '+228 90 12 34 56',
            nationality: 'Togolaise',
            totalBookings: 5,
            totalSpent: 450000,
            lastBooking: '2024-08-15',
            status: 'vip',
            joinDate: '2023-03-12'
        },
        {
            id: '2',
            firstName: 'Sarah',
            lastName: 'Ablavi',
            email: 'sarah.ablavi@gmail.com',
            phone: '+228 91 45 67 89',
            nationality: 'Française',
            totalBookings: 2,
            totalSpent: 180000,
            lastBooking: '2024-07-22',
            status: 'actif',
            joinDate: '2024-01-08'
        },
        {
            id: '3',
            firstName: 'Jean-Baptiste',
            lastName: 'Kokou',
            email: 'jb.kokou@yahoo.fr',
            phone: '+228 92 78 90 12',
            nationality: 'Togolaise',
            totalBookings: 8,
            totalSpent: 720000,
            lastBooking: '2024-08-20',
            status: 'vip',
            joinDate: '2022-11-15'
        }
    ];
    
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
            <p className="text-gray-600">Base de données des clients</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Upload size={18} />
              Importer
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Plus size={18} />
              Nouveau client
            </button>
          </div>
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-blue-600">{clients.length}</div>
            <div className="text-sm text-gray-600">Total clients</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-green-600">
              {clients.filter(c => c.status === 'vip').length}
            </div>
            <div className="text-sm text-gray-600">Clients VIP</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-purple-600">
              {clients.reduce((sum, c) => sum + c.totalBookings, 0)}
            </div>
            <div className="text-sm text-gray-600">Total réservations</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-orange-600">
              {clients.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">Chiffre d'affaires</div>
          </div>
        </div>
  
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nationalité</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Réservations</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total dépensé</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dernière visite</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {client.firstName[0]}{client.lastName[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {client.firstName} {client.lastName}
                        </div>
                        <div className="text-sm text-gray-600">Client depuis {client.joinDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail size={14} />
                        {client.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone size={14} />
                        {client.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{client.nationality}</td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-blue-600">{client.totalBookings}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-green-600">
                      {client.totalSpent.toLocaleString()} FCFA
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{client.lastBooking}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={client.status} type="client" />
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