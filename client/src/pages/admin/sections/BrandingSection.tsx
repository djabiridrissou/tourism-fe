import { Palette, Globe, Target, Zap } from "lucide-react";

const BrandingSection: React.FC = () => {
    const brandColors = [
        { name: 'Bleu Primaire', hex: '#3B82F6', usage: 'Actions principales' },
        { name: 'Vert Émeraude', hex: '#10B981', usage: 'Succès, Nature' },
        { name: 'Violet', hex: '#8B5CF6', usage: 'Premium, Luxe' },
        { name: 'Orange', hex: '#F97316', usage: 'Alertes, Promotions' },
    ];

    return (
        <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20">
                <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                        <Palette className="w-6 h-6 text-white" />
                    </div>
                    Identité Visuelle
                </h2>

                {/* Logo Section */}
                <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4">Logo & Variations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-6 rounded-xl border-2 border-gray-200">
                            <div className="w-full h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
                                <Globe className="w-16 h-16 text-white" />
                            </div>
                            <p className="font-medium text-center">Logo Principal</p>
                        </div>
                        <div className="bg-gray-900 p-6 rounded-xl">
                            <div className="w-full h-32 flex items-center justify-center">
                                <Globe className="w-16 h-16 text-white" />
                            </div>
                            <p className="font-medium text-center text-white">Version Claire</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl border-2 border-gray-200">
                            <div className="w-full h-32 flex items-center justify-center">
                                <Globe className="w-16 h-16 text-gray-900" />
                            </div>
                            <p className="font-medium text-center">Monochrome</p>
                        </div>
                    </div>
                </div>

                {/* Colors */}
                <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4">Palette de Couleurs</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {brandColors.map((color) => (
                            <div key={color.hex} className="bg-white p-4 rounded-xl border-2 border-gray-200">
                                <div
                                    className="w-full h-24 rounded-lg mb-3 shadow-inner"
                                    style={{ backgroundColor: color.hex }}
                                ></div>
                                <p className="font-bold text-gray-900">{color.name}</p>
                                <p className="text-sm text-gray-600 font-mono">{color.hex}</p>
                                <p className="text-xs text-gray-500 mt-1">{color.usage}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Typography */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Typographie</h3>
                    <div className="bg-white p-6 rounded-xl border-2 border-gray-200">
                        <div className="space-y-4">
                            <div>
                                <p className="text-4xl font-black text-gray-900">Titre Principal</p>
                                <p className="text-sm text-gray-500">Font: Inter Black, 36px</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">Sous-titre</p>
                                <p className="text-sm text-gray-500">Font: Inter Bold, 24px</p>
                            </div>
                            <div>
                                <p className="text-base text-gray-700">Texte de paragraphe standard pour le contenu principal.</p>
                                <p className="text-sm text-gray-500">Font: Inter Regular, 16px</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Brand Guidelines */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">
                <h3 className="text-2xl font-black mb-4">Directives de Marque</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                            <Target className="w-5 h-5" />
                            Notre Mission
                        </h4>
                        <p className="text-white/90">
                            Promouvoir le tourisme togolais à travers une expérience digitale moderne et accessible.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                            <Zap className="w-5 h-5" />
                            Nos Valeurs
                        </h4>
                        <p className="text-white/90">
                            Innovation, Authenticité, Durabilité, Excellence dans le service.
                        </p>
                    </div>
                </div>
                <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all font-bold">
                    Télécharger le Guide Complet
                </button>
            </div>
        </div>
    );
};

export default BrandingSection;