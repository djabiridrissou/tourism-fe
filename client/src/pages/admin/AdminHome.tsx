import { useState } from 'react';
import { 
  MapPin, Users, Calendar, TrendingUp, Clock, 
  CreditCard, Eye, ChevronUp, ChevronDown, 
  Star, Globe, Activity, ArrowUpRight,
  Sparkles, DollarSign, Navigation, Award
} from 'lucide-react';

// Types
interface StatCard {
  label: string;
  value: string | number;
  icon: React.ComponentType<any>;
  gradient: string;
  trend?: string;
  trendUp?: boolean;
  prefix?: string;
}

interface Booking {
  id: string;
  destination: string;
  client: string;
  date: string;
  amount: number;
  status: 'confirmée' | 'en_attente' | 'annulée';
  nights: number;
}

interface TopDestination {
  name: string;
  region: string;
  bookings: number;
  revenue: number;
  trend: number;
  rating: number;
  image: string;
}

// Components
const StatCard: React.FC<{ stat: StatCard; index: number }> = ({ stat, index }) => (
  <div 
    className="relative bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    <div className="absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-300"
         style={{ background: stat.gradient }}></div>
    
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
          <stat.icon className="w-7 h-7 text-white" />
        </div>
        {stat.trend && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${
            stat.trendUp 
              ? 'bg-green-100 text-green-700 animate-pulse' 
              : 'bg-red-100 text-red-700'
          }`}>
            {stat.trendUp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {stat.trend}
          </div>
        )}
      </div>
      <div>
        <p className="text-4xl font-black text-gray-900 mb-2 tracking-tight">
          {stat.prefix && <span className="text-2xl text-gray-500">{stat.prefix}</span>}
          {stat.value}
        </p>
        <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">{stat.label}</p>
      </div>
    </div>
  </div>
);

const BookingRow: React.FC<{ booking: Booking; index: number }> = ({ booking, index }) => (
  <div 
    className="group flex items-center justify-between p-5 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-2xl transition-all duration-300 cursor-pointer"
    style={{ animationDelay: `${index * 50}ms` }}
  >
    <div className="flex items-center gap-4">
      <div className="relative">
        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
          {booking.destination.slice(0, 2).toUpperCase()}
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
      </div>
      <div>
        <p className="font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors">{booking.destination}</p>
        <p className="text-sm text-gray-600 flex items-center gap-2">
          <Users size={14} className="text-gray-400" />
          {booking.client} • {booking.nights} nuits
        </p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-black text-xl text-gray-900 mb-1">{booking.amount.toLocaleString()} <span className="text-sm font-medium text-gray-500">FCFA</span></p>
      <div className="flex items-center gap-2 justify-end">
        <span className="text-xs text-gray-500">{booking.date}</span>
        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
          booking.status === 'confirmée' ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' :
          booking.status === 'en_attente' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
          'bg-gradient-to-r from-red-400 to-red-600 text-white'
        }`}>
          {booking.status === 'confirmée' ? '✓ Confirmée' :
           booking.status === 'en_attente' ? '⏳ En attente' : '✗ Annulée'}
        </span>
      </div>
    </div>
  </div>
);

const DestinationCard: React.FC<{ destination: TopDestination; index: number }> = ({ destination, index }) => {
  // Images alternatives locales ou gradients de fallback
  const gradients = [
    'from-emerald-400 via-teal-500 to-cyan-600',
    'from-violet-400 via-purple-500 to-indigo-600',
    'from-orange-400 via-red-500 to-pink-600',
    'from-blue-400 via-indigo-500 to-purple-600'
  ];

  return (
    <div 
      className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image ou Gradient */}
      <div className="relative h-48 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-90`}></div>
        
        {/* Overlay animé */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
        
        {/* Badge de tendance */}
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-black backdrop-blur-md ${
            destination.trend > 0 
              ? 'bg-white/90 text-green-600' 
              : 'bg-white/90 text-red-600'
          } shadow-lg`}>
            {destination.trend > 0 ? '↗' : '↘'} {Math.abs(destination.trend)}%
          </span>
        </div>

        {/* Icône de destination */}
        <div className="absolute bottom-4 left-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-black text-xl text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
              {destination.name}
            </h3>
            <p className="text-sm text-gray-600 flex items-center gap-1">
              <Navigation size={14} />
              {destination.region}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-bold text-yellow-700">{destination.rating}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Users size={16} className="text-blue-600" />
              Réservations
            </span>
            <span className="font-black text-lg text-gray-900">{destination.bookings}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <DollarSign size={16} className="text-green-600" />
              Revenus
            </span>
            <span className="font-black text-lg text-gray-900">
              {(destination.revenue / 1000).toFixed(0)}k
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
          Voir détails
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
};

// Data
const stats: StatCard[] = [
  { 
    label: 'Sites touristiques', 
    value: 47, 
    icon: MapPin, 
    gradient: 'from-blue-400 to-blue-600',
    trend: '12%',
    trendUp: true
  },
  { 
    label: 'Visiteurs ce mois', 
    value: '2,847', 
    icon: Users, 
    gradient: 'from-green-400 to-green-600',
    trend: '23%',
    trendUp: true
  },
  { 
    label: 'Réservations actives', 
    value: 156, 
    icon: Calendar, 
    gradient: 'from-purple-400 to-purple-600',
    trend: '8%',
    trendUp: true
  },
  { 
    label: 'Revenus mensuels', 
    value: '8.45M', 
    icon: CreditCard, 
    gradient: 'from-orange-400 to-red-500',
    trend: '15%',
    trendUp: true,
    prefix: ''
  },
];

const recentBookings: Booking[] = [
  { 
    id: '1', 
    destination: 'Cascade de Kpalimé', 
    client: 'Koffi Mensah', 
    date: '24 août', 
    amount: 125000,
    status: 'confirmée',
    nights: 2
  },
  { 
    id: '2', 
    destination: 'Parc National Fazao', 
    client: 'Ama Adjoua', 
    date: '25 août', 
    amount: 85000,
    status: 'en_attente',
    nights: 1
  },
  { 
    id: '3', 
    destination: 'Lac Togo', 
    client: 'Jean-Baptiste K.', 
    date: '26 août', 
    amount: 95000,
    status: 'confirmée',
    nights: 3
  },
  { 
    id: '4', 
    destination: 'Marché des Féticheurs', 
    client: 'Sarah Ablavi', 
    date: '27 août', 
    amount: 45000,
    status: 'confirmée',
    nights: 1
  },
];

const topDestinations: TopDestination[] = [
  { 
    name: 'Cascade de Kpalimé', 
    region: 'Région des Plateaux',
    bookings: 89, 
    revenue: 2450000,
    trend: 18,
    rating: 4.8,
    image: ''
  },
  { 
    name: 'Parc National Fazao', 
    region: 'Région Centrale',
    bookings: 67, 
    revenue: 1890000,
    trend: 12,
    rating: 4.6,
    image: ''
  },
  { 
    name: 'Lac Togo', 
    region: 'Région Maritime',
    bookings: 54, 
    revenue: 1350000,
    trend: -5,
    rating: 4.4,
    image: ''
  },
  { 
    name: 'Marché des Féticheurs', 
    region: 'Région Maritime',
    bookings: 43, 
    revenue: 980000,
    trend: 25,
    rating: 4.2,
    image: ''
  },
];

const AdminDashboard: React.FC = () => {
  const [period, setPeriod] = useState('7j');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Effet de particules flottantes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 p-8 mx-auto space-y-8">
        {/* Header avec effet glassmorphism */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-4xl font-black text-gray-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tableau de bord
                </h1>
              </div>
              <p className="text-gray-600 text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                Gestion du tourisme au Togo
              </p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={period} 
                onChange={(e) => setPeriod(e.target.value)}
                className="px-6 py-3 bg-white/80 backdrop-blur border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-lg"
              >
                <option value="7j">📅 7 derniers jours</option>
                <option value="30j">📅 30 derniers jours</option>
                <option value="90j">📅 3 derniers mois</option>
                <option value="12m">📅 12 derniers mois</option>
              </select>
              <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-bold">
                <Eye size={20} />
                Rapport détaillé
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards avec animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Clock size={20} className="text-white" />
                  </div>
                  Réservations récentes
                </h2>
                <button className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:from-blue-700 hover:to-purple-700 font-bold text-sm flex items-center gap-1 transition-all">
                  Voir tout <ArrowUpRight size={16} className="text-blue-600" />
                </button>
              </div>
              <div className="space-y-2">
                {recentBookings.map((booking, index) => (
                  <BookingRow key={booking.id} booking={booking} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Activity Summary */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Activity size={20} className="text-white" />
                </div>
                Activité aujourd'hui
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Nouvelles réservations</span>
                  <span className="font-black text-xl text-green-600">+12</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Visiteurs en ligne</span>
                  <span className="font-black text-xl text-blue-600">47</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Annulations</span>
                  <span className="font-black text-xl text-red-600">2</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Revenus du jour</span>
                  <span className="font-black text-xl text-purple-700">340k</span>
                </div>
              </div>
            </div>

            {/* Performance Widget */}
            <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <TrendingUp size={24} />
                  </div>
                  <h3 className="font-black text-xl">Performance</h3>
                </div>
                <p className="text-white/80 mb-6">Ce mois vs mois dernier</p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/90">Réservations</span>
                    <span className="font-black text-2xl text-green-300">+23%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/90">Revenus</span>
                    <span className="font-black text-2xl text-yellow-300">+15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/90">Nouveaux clients</span>
                    <span className="font-black text-2xl text-cyan-300">+31%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Destinations */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Award size={20} className="text-white" />
              </div>
              Destinations les plus populaires
            </h2>
            <button className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text hover:from-green-700 hover:to-emerald-700 font-bold text-sm flex items-center gap-1 transition-all">
              Gérer les destinations <ArrowUpRight size={16} className="text-green-600" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topDestinations.map((destination, index) => (
              <DestinationCard key={destination.name} destination={destination} index={index} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -30px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(30px, 10px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 20s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;