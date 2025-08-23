import { ChevronRight, CheckCircle, Bell } from "lucide-react";

const RecentActivity: React.FC = () => {
    const activities = [
      { id: 1, user: 'Admin Koffi', action: 'a ajouté une nouvelle destination', target: 'Mont Agou', time: 'Il y a 2 heures', status: 'success' },
      { id: 2, user: 'Marie A.', action: 'a modifié les tarifs', target: 'Cascade de Kpalimé', time: 'Il y a 4 heures', status: 'warning' },
      { id: 3, user: 'System', action: 'Sauvegarde automatique effectuée', target: 'Base de données', time: 'Il y a 6 heures', status: 'success' },
    ];
  
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-900">Activité Récente</h2>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
            Voir tout <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-all">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.status === 'success' ? 'bg-green-100' : 'bg-yellow-100'
              }`}>
                {activity.status === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <Bell className="w-5 h-5 text-yellow-600" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-gray-900">
                  <span className="font-bold">{activity.user}</span>
                  {' '}{activity.action}{' '}
                  <span className="font-bold text-blue-600">{activity.target}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  export default RecentActivity;