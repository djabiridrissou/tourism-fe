import { Destination } from "@/helpers/typeDef";
import { PlusCircle, Search, Package, BarChart3, MapPin, Star, MoreVertical, Edit3, Trash2 } from "lucide-react";
import { useState } from "react";

const Destinations: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  
    const destinations: any[] = [
      {
        _id: '1',
        name: 'Cascade de Kpalimé',
        region: 'Plateaux',
        category: 'Nature',
        status: 'active',
        visitors: 2847,
        revenue: 2450000,
        rating: 4.8,
        images: 24,
        lastUpdate: '2024-08-20'
      },
      {
        _id: '2',
        description: 'Parc National Fazao',
        region: 'Centrale',
        category: 'Parc',
        status: 'active',
        visitors: 1892,
        revenue: 1890000,
        rating: 4.6,
        images: 18,
        lastUpdate: '2024-08-19'
      },
      {
        _id: '3',
        name: 'Lac Togo',
        region: 'Maritime',
        category: 'Nature',
        status: 'maintenance',
        visitors: 1234,
        revenue: 1350000,
        rating: 4.4,
        images: 15,
        lastUpdate: '2024-08-18'
      },
    ];
  
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Gestion des Destinations</h2>
              <p className="text-gray-600">Gérez les sites touristiques et attractions</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all font-bold">
              <PlusCircle size={20} />
              Nouvelle Destination
            </button>
          </div>
        </div>
  
        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="all">Toutes catégories</option>
              <option value="nature">Nature</option>
              <option value="culture">Culture</option>
              <option value="parc">Parcs</option>
              <option value="plage">Plages</option>
            </select>
            <div className="flex gap-2 bg-white/50 p-1 rounded-xl border border-gray-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Package size={18} />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <BarChart3 size={18} />
              </button>
            </div>
          </div>
        </div>
  
        {/* Destinations Grid/Table */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <div key={dest.id} className="group bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition-all">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-600 relative">
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${
                      dest.status === 'active' ? 'bg-green-500/90 text-white' :
                      dest.status === 'maintenance' ? 'bg-yellow-500/90 text-white' :
                      'bg-red-500/90 text-white'
                    }`}>
                      {dest.status === 'active' ? 'Actif' : dest.status === 'maintenance' ? 'Maintenance' : 'Inactif'}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-black text-xl mb-1">{dest.name}</h3>
                    <p className="text-sm flex items-center gap-1">
                      <MapPin size={14} />
                      {dest.region}
                    </p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="text-center p-2 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-black text-blue-600">{dest.visitors}</p>
                      <p className="text-xs text-gray-600">Visiteurs</p>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded-lg">
                      <p className="text-2xl font-black text-green-600">{(dest.revenue / 1000000).toFixed(1)}M</p>
                      <p className="text-xs text-gray-600">Revenus</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-bold">{dest.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
            
                      <span className="text-sm">{dest.images} photos</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                      Modifier
                    </button>
                    <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Destination</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Visiteurs</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Revenus</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Note</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {destinations.map((dest) => (
                  <tr key={dest.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{dest.name}</p>
                        <p className="text-sm text-gray-600">{dest.region}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {dest.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        dest.status === 'active' ? 'bg-green-100 text-green-700' :
                        dest.status === 'maintenance' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {dest.status === 'active' ? 'Actif' : dest.status === 'maintenance' ? 'Maintenance' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold">{dest.visitors.toLocaleString()}</td>
                    <td className="px-6 py-4 font-bold">{(dest.revenue / 1000000).toFixed(1)}M FCFA</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-bold">{dest.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit3 size={16} />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  export default Destinations;