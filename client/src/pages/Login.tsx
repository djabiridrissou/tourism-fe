import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Coffee } from 'lucide-react';
import { useLoginMutation } from '@/services/api';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

export default function MowokiLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [login, { isLoading: loading }] = useLoginMutation();

    const handleSubmit = (e: any) => {
        // Prévenir le comportement par défaut du formulaire
        e.preventDefault();

        if (!email || !password) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Veuillez saisir votre adresse e-mail et votre mot de passe.',
            })
            return;
        }

        const credentials = { email, password };
        login(credentials)
            .unwrap()
            .then((response) => {
                localStorage.setItem('token', response?.token);
                localStorage.setItem('role', response?.payload?.role);
                localStorage.setItem('userId', response?.payload?.id);
                localStorage.setItem('email', response?.payload?.email);
                navigate("/admin/dashboard");
            })
            .catch((error) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Erreur de connexion',
                    text: error.data?.message || 'Une erreur est survenue lors de la connexion',
                });
            });
    };

    return (
        <div className="flex max-h-screen bg-gray-100">
            {/* Section de gauche avec image */}
            <div className="hidden lg:flex lg:w-1/2 relative">
                <div className="absolute inset-0 bg-orange-700 opacity-30"></div>
                <img
                    src="https://images.pexels.com/photos/2245436/pexels-photo-2245436.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Voyageurs explorant une destination exotique"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-12">
                    <h1 className="text-4xl font-bold mb-6">Mowoki</h1>
                    <p className="text-xl mb-8 text-center">Découvrez des destinations extraordinaires et créez des souvenirs inoubliables</p>
                    <div className="flex space-x-4">
                        <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                            <Coffee size={32} />
                            <p className="mt-2">Expériences uniques</p>
                        </div>
                        <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                            <ArrowRight size={32} />
                            <p className="mt-2">Voyages personnalisés</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section de droite avec formulaire */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-800">Bon retour parmi nous!</h2>
                        <p className="text-gray-600 mt-3">Connectez-vous pour continuer votre aventure</p>
                    </div>

                    {/* Utilisation d'un form avec onSubmit pour éviter le rechargement */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Adresse email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-10 w-full py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    placeholder="votre@email.com"
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10 w-full py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember"
                                    type="checkbox"
                                    className="h-4 w-4 text-orange-700 focus:ring-orange-500 border-gray-300 rounded"
                                />
                                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                                    Se souvenir de moi
                                </label>
                            </div>
                            <a href="#" className="text-sm font-medium text-orange-700 hover:text-orange-600">
                                Mot de passe oublié?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className={`w-full flex justify-center items-center py-3 px-4 rounded-lg text-white font-medium transition 
              ${loading ? 'bg-orange-500' : 'bg-orange-700 hover:bg-orange-600'}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                            ) : null}
                            {loading ? 'Connexion en cours...' : 'Se connecter'}
                        </button>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Ou continuer avec</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="flex justify-center items-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50"
                            >
                                <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                </svg>
                                <span className="ml-2">Facebook</span>
                            </button>
                            <button
                                type="button"
                                className="flex justify-center items-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50"
                            >
                                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                                <span className="ml-2">Twitter</span>
                            </button>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <p className="text-gray-600">
                            Pas encore de compte?{' '}
                            <a href="#" className="font-medium text-orange-700 hover:text-orange-600">
                                S'inscrire
                            </a>
                        </p>
                    </div>

                    <div className="mt-12 border-t border-gray-200 pt-6">
                        {/*   <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-500 hover:text-gray-600">Aide</a>
              <a href="#" className="text-gray-500 hover:text-gray-600">Conditions</a>
              <a href="#" className="text-gray-500 hover:text-gray-600">Confidentialité</a>
            </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
}