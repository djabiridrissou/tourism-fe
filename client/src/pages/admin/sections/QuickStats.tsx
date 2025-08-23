import { MapPin, Users, Calendar, DollarSign } from "lucide-react";

const QuickStats: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <MapPin className="w-8 h-8" />
                    <span className="text-3xl font-black">47</span>
                </div>
                <p className="font-medium">Destinations Actives</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <Users className="w-8 h-8" />
                    <span className="text-3xl font-black">2.8k</span>
                </div>
                <p className="font-medium">Visiteurs ce mois</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <Calendar className="w-8 h-8" />
                    <span className="text-3xl font-black">156</span>
                </div>
                <p className="font-medium">Réservations Actives</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-2xl text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <DollarSign className="w-8 h-8" />
                    <span className="text-3xl font-black">8.4M</span>
                </div>
                <p className="font-medium">Revenus (FCFA)</p>
            </div>
        </div>
    );
};

export default QuickStats;