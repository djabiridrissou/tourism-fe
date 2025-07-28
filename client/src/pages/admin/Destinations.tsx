import React, { useState, useEffect } from 'react';
import { useGetDestinationsQuery } from '@/services/api';
import { Heart, ChevronRight, Edit, Trash2, Search, ChevronLeft, ChevronUp, Download, X, Eye, MapPin } from 'lucide-react';
import AddDestinationModal from '@/components/home/AddDestination';
import Swal from 'sweetalert2';
import axios from 'axios';

interface Destination {
    _id: string;
    country: string;
    region: string;
    description: string;
    shortDescription: string;
    imageUrl: string;
    coordinates: any;
    topAttractions: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
}

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

interface ImageModalProps {
    imageUrl: string;
    altText: string;
    onClose: () => void;
    onNext?: () => void;
    onPrev?: () => void;
    showNavigation?: boolean;
}

const ImageModal: React.FC<ImageModalProps> = ({
    imageUrl,
    altText,
    onClose,
    onNext,
    onPrev,
    showNavigation = false
}) => {
    const [zoomLevel, setZoomLevel] = useState(1);

    const handleZoom = () => {
        setZoomLevel(zoomLevel === 1 ? 2 : 1);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
            onClick={onClose}
        >
            <div
                className="relative max-w-4xl w-full p-4"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 z-10"
                >
                    <X className="h-6 w-6 text-gray-800" />
                </button>

                <div className="flex flex-col items-center">
                    <img
                        src={imageUrl}
                        alt={altText}
                        className="max-h-[80vh] max-w-full mx-auto object-contain rounded-lg cursor-zoom-in"
                        style={{ transform: `scale(${zoomLevel})` }}
                        onClick={handleZoom}
                    />
                </div>
            </div>
        </div>
    );
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md ${
                        currentPage === 1 
                            ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    Précédent
                </button>
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`ml-3 relative inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md ${
                        currentPage === totalPages 
                            ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    Suivant
                </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm text-gray-700">
                        Affichage de{' '}
                        <span className="font-medium">{(currentPage - 1) * 6 + 1}</span> à{' '}
                        <span className="font-medium">{Math.min(currentPage * 6, totalPages * 6)}</span> sur{' '}
                        <span className="font-medium">{totalPages * 6}</span> résultats
                    </p>
                </div>
                <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`relative inline-flex items-center px-2 py-2 rounded-l-md border text-sm font-medium ${
                                currentPage === 1 
                                    ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'
                            }`}
                        >
                            <span className="sr-only">Précédent</span>
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
                            let pageNumber;
                            if (totalPages <= 5) {
                                pageNumber = index + 1;
                            } else if (currentPage <= 3) {
                                pageNumber = index + 1;
                            } else if (currentPage >= totalPages - 2) {
                                pageNumber = totalPages - 4 + index;
                            } else {
                                pageNumber = currentPage - 2 + index;
                            }
                            
                            return (
                                <button
                                    key={pageNumber}
                                    onClick={() => onPageChange(pageNumber)}
                                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                        currentPage === pageNumber
                                            ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                                            : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'
                                    }`}
                                >
                                    {pageNumber}
                                </button>
                            );
                        })}
                        <button
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`relative inline-flex items-center px-2 py-2 rounded-r-md border text-sm font-medium ${
                                currentPage === totalPages 
                                    ? 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'
                            }`}
                        >
                            <span className="sr-only">Suivant</span>
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
};

const useDebounce = <T,>(value: T, delay: number): T => {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};

const Destinations: React.FC = () => {
    const [page, setPage] = useState(1);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const openAddModal = () => {
        setEditingDestination(null);
        setIsAddModalOpen(true);
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const [showScrollToTop, setShowScrollToTop] = useState(false);
    const [selectedImage, setSelectedImage] = useState<{
        url: string;
        alt: string;
        index: number;
    } | null>(null);
    const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [editingDestination, setEditingDestination] = useState<Destination | null>(null);

    const {
        data: destinationsData,
        isLoading,
        error,
        refetch
    } = useGetDestinationsQuery({
        page,
        searchQuery: debouncedSearchTerm,
        limit: 6
    });

    const handleSubmit = async (formData: FormData) => {
        setIsSubmitting(true);
        
        try {
            const token = localStorage.getItem('token');

            console.log("token ", token);
            
            if (!token) {
                throw new Error("Authentification requise. Veuillez vous connecter.");
            }
            
            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URL}api/v1/destination/create`, 
                formData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
            
            await Swal.fire({
                title: 'Succès!',
                text: 'La destination a été ajoutée avec succès',
                icon: 'success',
                confirmButtonText: 'OK'
            });
            
            refetch();
            closeAddModal();
        } catch (error) {
            let errorMessage = "Une erreur s'est produite lors de l'ajout de la destination";
            
            if (axios.isAxiosError(error)) {
                errorMessage = error.response?.data?.message || errorMessage;
            }
            
            await Swal.fire({
                title: 'Erreur!',
                text: errorMessage,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const destinations = destinationsData?.data || [];
    const totalPages = destinationsData?.pagination?.totalPages || 1;

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop } = e.currentTarget;
        setShowScrollToTop(scrollTop > 300);
    };

    const scrollToTop = () => {
        const contentElement = document.getElementById('destinations-content');
        if (contentElement) {
            contentElement.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    const openImageModal = (imageUrl: string, altText: string, index: number) => {
        setSelectedImage({ url: imageUrl, alt: altText, index });
    };

    const closeImageModal = () => {
        setSelectedImage(null);
    };

    const handleEdit = (destination: Destination) => {
        setEditingDestination(destination);
        setIsAddModalOpen(true);
    };

    const handleDelete = async (destination: Destination) => {
        const result = await Swal.fire({
            title: 'Êtes-vous sûr ?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Vous êtes sur le point de supprimer :</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold text-gray-900">${destination.country} - ${destination.region}</p>
                        <p class="text-sm text-gray-600 mt-1">${destination.description}</p>
                    </div>
                    <p class="mt-3 text-red-600">Cette action est irréversible !</p>
                </div>
            `,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Oui, supprimer',
            cancelButtonText: 'Annuler',
            customClass: {
                popup: 'rounded-lg',
                title: 'text-lg font-semibold',
                htmlContainer: 'text-sm'
            }
        });

        if (result.isConfirmed) {
            // Ici tu peux ajouter ta logique de suppression
            console.log(`Delete destination with ID: ${destination._id}`);
            
            // Exemple de feedback après suppression réussie
            await Swal.fire({
                title: 'Supprimé !',
                text: 'La destination a été supprimée avec succès.',
                icon: 'success',
                confirmButtonText: 'OK',
                customClass: {
                    popup: 'rounded-lg'
                }
            });
            
            // Recharger les données
            refetch();
        }
    };

    const handleView = (destination: Destination) => {
        setSelectedDestination(destination);
        setIsViewModalOpen(true);
    };

    const closeViewModal = () => {
        setIsViewModalOpen(false);
        setSelectedDestination(null);
    };

    const closeAddModal = () => {
        setIsAddModalOpen(false);
        setEditingDestination(null);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <div className="max-h-screen flex flex-col bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="px-6 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Gestion des Destinations</h1>
                            <p className="text-sm text-gray-600 mt-1">Gérez et organisez vos destinations de voyage</p>
                        </div>
                        <button
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            onClick={openAddModal}
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Ajouter une destination
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                placeholder="Rechercher ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="text-sm text-gray-500 hover:text-gray-700"
                            >
                                Effacer
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Table Content */}
            <div
                id="destinations-content"
                className="flex-1 overflow-auto"
                onScroll={handleScroll}
            >
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-2 border-indigo-500 border-t-transparent"></div>
                    </div>
                ) : error ? (
                    <div className="m-6">
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">Erreur de chargement</h3>
                                    <p className="mt-1 text-sm text-red-700">Impossible de charger les destinations. Veuillez réessayer.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : destinations.length === 0 ? (
                    <div className="m-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune destination trouvée</h3>
                            <p className="text-gray-500">
                                {debouncedSearchTerm 
                                    ? 'Aucun résultat ne correspond à votre recherche.' 
                                    : 'Commencez par ajouter votre première destination.'
                                }
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white shadow-sm border border-gray-200 mx-6 mt-6 rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Image
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Destination
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Attractions principales
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date de création
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {destinations.map((destination: Destination, index: number) => (
                                    <tr key={destination._id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="relative">
                                                <img
                                                    src={`${import.meta.env.VITE_BASE_URL}${destination.imageUrl}`}
                                                    alt={`${destination.country} - ${destination.region}`}
                                                    className="h-12 w-12 rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity duration-200 shadow-sm"
                                                    onClick={() => openImageModal(
                                                        `${import.meta.env.VITE_BASE_URL}${destination.imageUrl}`,
                                                        `${destination.country} - ${destination.region}`,
                                                        index
                                                    )}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {destination.country}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {destination.region}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 max-w-xs">
                                                <p className="truncate" title={destination.description}>
                                                    {destination.description}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {destination.topAttractions.slice(0, 2).map((attraction, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                                                    >
                                                        {attraction}
                                                    </span>
                                                ))}
                                                {destination.topAttractions.length > 2 && (
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                        +{destination.topAttractions.length - 2}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {formatDate(destination.createdAt)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button
                                                    onClick={() => handleView(destination)}
                                                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors duration-150"
                                                    title="Voir les détails"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(destination)}
                                                    className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50 transition-colors duration-150"
                                                    title="Modifier"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(destination)}
                                                    className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors duration-150"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 className="h-4 w-4" />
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

            {/* Pagination at bottom */}
            {!isLoading && destinations.length > 0 && (
                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}

            {/* Scroll to top button */}
            {showScrollToTop && (
                <button
                    className="fixed bottom-6 right-6 p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    onClick={scrollToTop}
                >
                    <ChevronUp className="h-5 w-5" />
                </button>
            )}

            {/* View Destination Modal */}
            {isViewModalOpen && selectedDestination && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={closeViewModal}></div>
                        
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        
                        <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex-shrink-0">
                                            <img
                                                src={`${import.meta.env.VITE_BASE_URL}${selectedDestination.imageUrl}`}
                                                alt={`${selectedDestination.country} - ${selectedDestination.region}`}
                                                className="h-12 w-12 rounded-lg object-cover border-2 border-white shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">
                                                {selectedDestination.country}
                                            </h3>
                                            <p className="text-indigo-100">
                                                {selectedDestination.region}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={closeViewModal}
                                        className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-lg transition-colors duration-200"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="px-6 py-6">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Image Section */}
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide">Image de la destination</h4>
                                        <div className="relative">
                                            <img
                                                src={`${import.meta.env.VITE_BASE_URL}${selectedDestination.imageUrl}`}
                                                alt={`${selectedDestination.country} - ${selectedDestination.region}`}
                                                className="w-full h-64 object-cover rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-200"
                                                onClick={() => openImageModal(
                                                    `${import.meta.env.VITE_BASE_URL}${selectedDestination.imageUrl}`,
                                                    `${selectedDestination.country} - ${selectedDestination.region}`,
                                                    0
                                                )}
                                            />
                                            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 rounded-lg transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                                                <Eye className="h-8 w-8 text-white" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details Section */}
                                    <div className="space-y-6">
                                        {/* Basic Info */}
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">Informations générales</h4>
                                            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                                <div className="flex justify-between items-start">
                                                    <span className="text-sm font-medium text-gray-500">Pays:</span>
                                                    <span className="text-sm text-gray-900 font-medium capitalize">{selectedDestination.country}</span>
                                                </div>
                                                <div className="flex justify-between items-start">
                                                    <span className="text-sm font-medium text-gray-500">Région:</span>
                                                    <span className="text-sm text-gray-900 font-medium capitalize">{selectedDestination.region}</span>
                                                </div>
                                                <div className="flex justify-between items-start">
                                                    <span className="text-sm font-medium text-gray-500">Créé le:</span>
                                                    <span className="text-sm text-gray-900">{formatDate(selectedDestination.createdAt)}</span>
                                                </div>
                                                <div className="flex justify-between items-start">
                                                    <span className="text-sm font-medium text-gray-500">Mis à jour le:</span>
                                                    <span className="text-sm text-gray-900">{formatDate(selectedDestination.updatedAt)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Descriptions */}
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">Description</h4>
                                            <div className="bg-gray-50 rounded-lg p-4">
                                                <p className="text-sm text-gray-700 leading-relaxed">
                                                    {selectedDestination.description || 'Aucune description disponible'}
                                                </p>
                                            </div>
                                        </div>

                                        {selectedDestination.shortDescription && (
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">Description courte</h4>
                                                <div className="bg-gray-50 rounded-lg p-4">
                                                    <p className="text-sm text-gray-700 leading-relaxed">
                                                        {selectedDestination.shortDescription}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Attractions & Tags */}
                                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Top Attractions */}
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">
                                            Attractions principales ({selectedDestination.topAttractions.length})
                                        </h4>
                                        {selectedDestination.topAttractions.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {selectedDestination.topAttractions.map((attraction, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                                                    >
                                                        {attraction}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-500 italic">Aucune attraction renseignée</p>
                                        )}
                                    </div>

                                    {/* Tags */}
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">
                                            Tags ({selectedDestination.tags.length})
                                        </h4>
                                        {selectedDestination.tags.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {selectedDestination.tags.map((tag, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-500 italic">Aucun tag renseigné</p>
                                        )}
                                    </div>
                                </div>

                                {/* Coordinates */}
                                {selectedDestination.coordinates && (
                                    <div className="mt-6">
                                        <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-3">Coordonnées</h4>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <div className="flex items-center space-x-4">
                                                <MapPin className="h-5 w-5 text-gray-400" />
                                                <span className="text-sm text-gray-700">
                                                    {selectedDestination.coordinates.lat}, {selectedDestination.coordinates.lng}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer Actions */}
                           {/*  <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        closeViewModal();
                                        handleEdit(selectedDestination);
                                    }}
                                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                                >
                                    <Edit className="h-4 w-4 mr-2" />
                                    Modifier
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        closeViewModal();
                                        handleDelete(selectedDestination);
                                    }}
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Supprimer
                                </button>
                            </div> */}
                        </div>
                    </div>
                </div>
            )}

            {/* Image Modal */}
            {selectedImage && (
                <ImageModal
                    imageUrl={selectedImage.url}
                    altText={selectedImage.alt}
                    onClose={closeImageModal}
                />
            )}

            {/* Add/Edit Destination Modal */}
            <AddDestinationModal
                isOpen={isAddModalOpen}
                onClose={closeAddModal}
                onSubmit={handleSubmit}
                isLoading={isSubmitting}
                editingDestination={editingDestination}
            />
        </div>
    );
};

export default Destinations;