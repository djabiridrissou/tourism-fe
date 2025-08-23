import { ChevronRight, MapPin, Star } from "lucide-react";

const PopularDestinations: React.FC = () => {
    const destinations = [
      { id: 1, name: 'Cascade de Kpalimé', region: 'Plateaux', visitors: 2847, revenue: 2450000, rating: 4.8 },
      { id: 2, name: 'Parc National Fazao', region: 'Centrale', visitors: 1892, revenue: 1890000, rating: 4.6 },
      { id: 3, name: 'Lac Togo', region: 'Maritime', visitors: 1234, revenue: 1350000, rating: 4.4 },
    ];
  
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-900">Destinations Populaires</h2>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
            Voir tout <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="space-y-4">
          {destinations.map((destination) => (
            <div key={destination.id} className="flex items-center gap-4 p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{destination.name}</h3>
                <p className="text-sm text-gray-600">{destination.region}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-bold">{destination.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{destination.visitors.toLocaleString()} visiteurs</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  
  export default PopularDestinations;