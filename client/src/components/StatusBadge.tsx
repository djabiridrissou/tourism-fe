const StatusBadge: React.FC<{ status: string; type?: string }> = ({ status, type = 'default' }) => {
    const getStatusConfig = () => {
        if (type === 'accommodation') {
            switch (status) {
                case 'actif': return 'bg-green-100 text-green-800';
                case 'inactif': return 'bg-gray-100 text-gray-800';
                case 'maintenance': return 'bg-yellow-100 text-yellow-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }
        if (type === 'client') {
            switch (status) {
                case 'vip': return 'bg-purple-100 text-purple-800';
                case 'actif': return 'bg-green-100 text-green-800';
                case 'inactif': return 'bg-gray-100 text-gray-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }
        if (type === 'reservation') {
            switch (status) {
                case 'confirmée': return 'bg-green-100 text-green-800';
                case 'en_attente': return 'bg-yellow-100 text-yellow-800';
                case 'annulée': return 'bg-red-100 text-red-800';
                case 'terminée': return 'bg-blue-100 text-blue-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }
        if (type === 'payment') {
            switch (status) {
                case 'payé': return 'bg-green-100 text-green-800';
                case 'partiel': return 'bg-yellow-100 text-yellow-800';
                case 'impayé': return 'bg-red-100 text-red-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }
        return 'bg-gray-100 text-gray-800';
    };

    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusConfig()}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
};



export default StatusBadge;