import StatusBadge from "@/components/StatusBadge";
import { FinanceItem } from "@/helpers/typeDef";
import { Download, Plus, TrendingUp, DollarSign, Calculator, Receipt, FileText, Edit, Trash2 } from "lucide-react";

export const FinancesPage: React.FC = () => {

    const finances: FinanceItem[] = [
        {
            id: 'F001',
            type: 'recette',
            category: 'Réservation hébergement',
            description: 'Réservation Auberge Cascade - Koffi M.',
            amount: 106000,
            tva: 19000,
            totalTTC: 125000,
            date: '2024-08-20',
            paymentMethod: 'Mobile Money',
            invoiceNumber: 'INV-2024-001',
            status: 'payé'
        },
        {
            id: 'F002',
            type: 'dépense',
            category: 'Commission partenaire',
            description: 'Commission Auberge Cascade - 15%',
            amount: 15900,
            tva: 2860,
            totalTTC: 18760,
            date: '2024-08-20',
            paymentMethod: 'Virement bancaire',
            status: 'payé'
        },
        {
            id: 'F003',
            type: 'recette',
            category: 'Transport',
            description: 'Location voiture avec chauffeur',
            amount: 42000,
            tva: 7560,
            totalTTC: 49560,
            date: '2024-08-19',
            paymentMethod: 'Espèces',
            invoiceNumber: 'INV-2024-002',
            status: 'payé'
        }
    ];
    
    const totalRecettes = finances.filter(f => f.type === 'recette').reduce((sum, f) => sum + f.totalTTC, 0);
    const totalDepenses = finances.filter(f => f.type === 'dépense').reduce((sum, f) => sum + f.totalTTC, 0);
    const totalTVA = finances.reduce((sum, f) => sum + f.tva, 0);
    const beneficeNet = totalRecettes - totalDepenses;
  
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Finances</h1>
            <p className="text-gray-600">Gestion comptable et fiscale</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download size={18} />
              Export PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <Plus size={18} />
              Nouvelle écriture
            </button>
          </div>
        </div>
  
        {/* Dashboard financier */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-200 bg-green-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-500 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-green-800">Recettes</h3>
            </div>
            <div className="text-2xl font-bold text-green-600 mb-1">
              {totalRecettes.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-green-700">Ce mois</div>
          </div>
  
          <div className="bg-white p-6 rounded-xl shadow-sm border border-red-200 bg-red-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-red-500 rounded-lg">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-red-800">Dépenses</h3>
            </div>
            <div className="text-2xl font-bold text-red-600 mb-1">
              {totalDepenses.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-red-700">Ce mois</div>
          </div>
  
          <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-200 bg-blue-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-blue-800">TVA collectée</h3>
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {totalTVA.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-blue-700">18% du HT</div>
          </div>
  
          <div className={`bg-white p-6 rounded-xl shadow-sm border ${
            beneficeNet >= 0 ? 'border-purple-200 bg-purple-50' : 'border-orange-200 bg-orange-50'
          }`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${
                beneficeNet >= 0 ? 'bg-purple-500' : 'bg-orange-500'
              }`}>
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <h3 className={`font-semibold ${
                beneficeNet >= 0 ? 'text-purple-800' : 'text-orange-800'
              }`}>
                {beneficeNet >= 0 ? 'Bénéfice' : 'Perte'}
              </h3>
            </div>
            <div className={`text-2xl font-bold mb-1 ${
              beneficeNet >= 0 ? 'text-purple-600' : 'text-orange-600'
            }`}>
              {Math.abs(beneficeNet).toLocaleString()} FCFA
            </div>
            <div className={`text-sm ${
              beneficeNet >= 0 ? 'text-purple-700' : 'text-orange-700'
            }`}>
              Net ce mois
            </div>
          </div>
        </div>
  
        {/* Tableau des écritures */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Écritures comptables</h2>
              <div className="flex items-center gap-3">
                <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                  <option>Tous les types</option>
                  <option>Recettes</option>
                  <option>Dépenses</option>
                </select>
                <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                  <option>Ce mois</option>
                  <option>Mois dernier</option>
                  <option>Cette année</option>
                </select>
              </div>
            </div>
          </div>
          
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant HT</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">TVA (18%)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total TTC</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paiement</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Facture</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {finances.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'recette' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.type === 'recette' ? 'Recette' : 'Dépense'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{item.category}</div>
                      <div className="text-sm text-gray-600">{item.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {item.amount.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {item.tva.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    {item.totalTTC.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.paymentMethod}</td>
                  <td className="px-6 py-4">
                    {item.invoiceNumber ? (
                      <span className="text-blue-600 font-medium">{item.invoiceNumber}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} type="payment" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <FileText size={16} />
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
  
        {/* Note fiscale */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="p-1 bg-blue-500 rounded">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">Information fiscale - Togo</h4>
              <p className="text-sm text-blue-800">
                TVA standard: 18% • Déclaration mensuelle obligatoire pour les entreprises avec CA  30M FCFA/an
                • Retenue à la source: 5% sur prestations de services
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };
