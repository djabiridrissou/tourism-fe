import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, MapPin, Plus, Minus } from 'lucide-react';

const AddDestinationModal = ({ isOpen, onClose, onSubmit, isLoading, editingDestination }: any) => {
  const [formData, setFormData] = useState<any>({
    country: '',
    region: '',
    description: '',
    shortDescription: '',
    rating: 0,
    coordinates: { lat: 0, lng: 0 },
    topAttractions: [''],
    tags: ['']
  });
  
  const [previewImage, setPreviewImage] = useState<any>(null);
  const [imageFile, setImageFile] = useState<any>(null);
  const fileInputRef = useRef<any>(null);
  const [errors, setErrors] = useState<any>({});
  const [isEditMode, setIsEditMode] = useState(false);

  // Effect pour initialiser le formulaire en mode édition
  useEffect(() => {
    if (editingDestination) {
      setIsEditMode(true);
      setFormData({
        country: editingDestination.country || '',
        region: editingDestination.region || '',
        description: editingDestination.description || '',
        shortDescription: editingDestination.shortDescription || '',
        rating: editingDestination.rating || 0,
        coordinates: editingDestination.coordinates || { lat: 0, lng: 0 },
        topAttractions: editingDestination.topAttractions?.length ? editingDestination.topAttractions : [''],
        tags: editingDestination.tags?.length ? editingDestination.tags : ['']
      });
      
      // Si une image existe, l'afficher en preview
      if (editingDestination.imageUrl) {
        setPreviewImage(editingDestination.imageUrl);
      }
    } else {
      // Mode ajout - réinitialiser le formulaire
      setIsEditMode(false);
      setFormData({
        country: '',
        region: '',
        description: '',
        shortDescription: '',
        rating: 0,
        coordinates: { lat: 0, lng: 0 },
        topAttractions: [''],
        tags: ['']
      });
      setPreviewImage(null);
      setImageFile(null);
    }
    
    // Réinitialiser les erreurs
    setErrors({});
  }, [editingDestination, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when field is edited
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleImageChange = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    
    // Create preview URL
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
    
    // Clear error
    if (errors.image) {
      setErrors({ ...errors, image: '' });
    }
  };

  const handleTopAttractionChange = (index: any, value: any) => {
    const updatedAttractions = [...formData.topAttractions];
    updatedAttractions[index] = value;
    setFormData({ ...formData, topAttractions: updatedAttractions });
  };

  const handleTagChange = (index: any, value: any) => {
    const updatedTags = [...formData.tags];
    updatedTags[index] = value;
    setFormData({ ...formData, tags: updatedTags });
  };

  const addTopAttraction = () => {
    setFormData({
      ...formData,
      topAttractions: [...formData.topAttractions, '']
    });
  };

  const removeTopAttraction = (index: any) => {
    const updatedAttractions = [...formData.topAttractions];
    updatedAttractions.splice(index, 1);
    setFormData({ ...formData, topAttractions: updatedAttractions });
  };

  const addTag = () => {
    setFormData({
      ...formData,
      tags: [...formData.tags, '']
    });
  };

  const removeTag = (index: any) => {
    const updatedTags = [...formData.tags];
    updatedTags.splice(index, 1);
    setFormData({ ...formData, tags: updatedTags });
  };

  const handleCoordinateChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      coordinates: {
        ...formData.coordinates,
        [name]: parseFloat(value) || 0
      }
    });
  };

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!formData.country.trim()) newErrors.country = 'Pays requis';
    if (!formData.region.trim()) newErrors.region = 'Région requise';
    if (!formData.description.trim()) newErrors.description = 'Description requise';
    if (!formData.shortDescription.trim()) newErrors.shortDescription = 'Description courte requise';
    
    // En mode édition, l'image n'est pas obligatoire si elle existe déjà
    if (!isEditMode && !imageFile) {
      newErrors.image = 'Image requise';
    }

    // Validate attractions and tags (remove empty ones)
    const validAttractions = formData.topAttractions.filter((item: any) => item.trim() !== '');
    const validTags = formData.tags.filter((item: any) => item.trim() !== '');

    setFormData({
      ...formData,
      topAttractions: validAttractions,
      tags: validTags
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    // Create FormData object for file upload
    const submitData = new FormData();
    
    // Ajouter l'ID si en mode édition
    if (isEditMode && editingDestination?.id) {
      submitData.append('id', editingDestination.id);
    }
    
    submitData.append('country', formData.country);
    submitData.append('region', formData.region);
    submitData.append('description', formData.description);
    submitData.append('shortDescription', formData.shortDescription);
    submitData.append('rating', formData.rating);
    submitData.append('coordinates', JSON.stringify(formData.coordinates));
    submitData.append('topAttractions', JSON.stringify(formData.topAttractions));
    submitData.append('tags', JSON.stringify(formData.tags));
    
    // Ajouter l'image seulement si un nouveau fichier a été sélectionné
    if (imageFile) {
      submitData.append('imageUrl', imageFile);
    }
    
    onSubmit(submitData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            {isEditMode ? 'Modifier la destination' : 'Ajouter une destination'}
          </h2>
          <button 
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pays *
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border ${errors.country ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500`}
                />
                {errors.country && <p className="mt-1 text-sm text-red-600">{errors.country}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Région *
                </label>
                <input
                  type="text"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border ${errors.region ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500`}
                />
                {errors.region && <p className="mt-1 text-sm text-red-600">{errors.region}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description complète *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className={`w-full px-3 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500`}
              />
              {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description courte *
              </label>
              <textarea
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleChange}
                rows={2}
                className={`w-full px-3 py-2 border ${errors.shortDescription ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500`}
              />
              {errors.shortDescription && <p className="mt-1 text-sm text-red-600">{errors.shortDescription}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Note
                </label>
                <input
                  type="number"
                  name="rating"
                  min="0"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center">
                    <MapPin className="mr-1 h-4 w-4" />
                    Coordonnées
                  </div>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="number"
                      name="lat"
                      placeholder="Latitude"
                      step="any"
                      value={formData.coordinates.lat}
                      onChange={handleCoordinateChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      name="lng"
                      placeholder="Longitude"
                      step="any"
                      value={formData.coordinates.lng}
                      onChange={handleCoordinateChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Points d'intérêt
              </label>
              {formData.topAttractions.map((attraction: any, index: any) => (
                <div key={`attraction-${index}`} className="flex mb-2">
                  <input
                    type="text"
                    value={attraction}
                    onChange={(e) => handleTopAttractionChange(index, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-l-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeTopAttraction(index)}
                    className="px-3 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-r-md"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addTopAttraction}
                className="mt-1 flex items-center text-sm text-indigo-600 hover:text-indigo-800"
              >
                <Plus className="h-4 w-4 mr-1" /> Ajouter un point d'intérêt
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tags
              </label>
              {formData.tags.map((tag: any, index: any) => (
                <div key={`tag-${index}`} className="flex mb-2">
                  <input
                    type="text"
                    value={tag}
                    onChange={(e) => handleTagChange(index, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-l-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeTag(index)}
                    className="px-3 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-r-md"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addTag}
                className="mt-1 flex items-center text-sm text-indigo-600 hover:text-indigo-800"
              >
                <Plus className="h-4 w-4 mr-1" /> Ajouter un tag
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image {!isEditMode && '*'}
                {isEditMode && !imageFile && (
                  <span className="text-sm text-gray-500 ml-2">(Optionnel - garder l'image actuelle si non modifiée)</span>
                )}
              </label>
              <div 
                className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${
                  errors.image ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-indigo-400'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-1 text-center">
                  {previewImage ? (
                    <div className="flex flex-col items-center">
                      <img 
                        src={previewImage} 
                        alt="Preview" 
                        className="h-32 object-cover rounded" 
                      />
                      <button
                        type="button"
                        className="mt-2 text-sm text-red-600 hover:text-red-800"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewImage(null);
                          setImageFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                      >
                        Supprimer
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none"
                        >
                          <span>Télécharger un fichier</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                          />
                        </label>
                        <p className="pl-1">ou glisser-déposer</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, GIF jusqu'à 10MB
                      </p>
                    </>
                  )}
                </div>
              </div>
              {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image}</p>}
            </div>
          </form>
        </div>
        
        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            type="button"
            className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            onClick={onClose}
          >
            Annuler
          </button>
          <button
            type="button"
            className={`px-4 py-2 bg-orange-700 rounded-md shadow-sm text-sm font-medium text-white hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 ${
              isLoading ? 'opacity-75 cursor-not-allowed' : ''
            }`}
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? 'Enregistrement...' : (isEditMode ? 'Modifier' : 'Enregistrer')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDestinationModal;