// features/destinations/components/DestinationForm.tsx
import { useState, useEffect } from 'react';
import { Plus, Minus, MapPin, Upload } from 'lucide-react';
import { Destination } from '@/helpers/typeDef';

interface Props {
  initial?: Destination;
  onSubmit: (fd: FormData) => void;
}

interface DestinationFormModalProps {
    initial?: Destination;
    isOpen: boolean;
    onClose: () => void;
    onSubmit: () => void;
  }
  

const DestinationFormModal: React.FC<DestinationFormModalProps> = ({
    initial,
    isOpen,
    onClose,
    onSubmit,
  }) => {
  const [form, setForm] = useState({
    country: '',
    region: '',
    description: '',
    shortDescription: '',
    rating: 0,
    coordinates: { lat: 0, lng: 0 },
    topAttractions: [''],
    tags: [''],
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (initial) {
      setForm({
        country: initial.country || '',
        region: initial.region || '',
        description: initial.description || '',
        shortDescription: initial.shortDescription || '',
        rating: initial.rating || 0,
        coordinates: initial.coordinates || { lat: 0, lng: 0 },
        topAttractions: initial.topAttractions?.length ? initial.topAttractions : [''],
        tags: initial.tags?.length ? initial.tags : [''],
      });
      setPreview(initial.imageUrl ? `${import.meta.env.VITE_PUBLIC_SERVER_URI}${initial.imageUrl}` : null);
    }
  }, [initial]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCoord = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, coordinates: { ...prev.coordinates, [name]: parseFloat(value) || 0 } }));
  };

  const handleArray = (arr: string[], setter: (val: string[]) => void, index: number, value: string) => {
    const updated = [...arr];
    updated[index] = value;
    setter(updated);
  };

  const addArray = (arr: string[], setter: (val: string[]) => void) => setter([...arr, '']);
  const removeArray = (arr: string[], setter: (val: string[]) => void, index: number) => setter(arr.filter((_, i) => i !== index));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (initial?._id) fd.append('id', initial._id);
    Object.entries(form).forEach(([key, value]) => {
      if (typeof value === 'object' && !Array.isArray(value)) {
        fd.append(key, JSON.stringify(value));
      } else {
        fd.append(key, Array.isArray(value) ? JSON.stringify(value) : value.toString());
      }
    });
    if (imageFile) fd.append('imageUrl', imageFile);
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="country" placeholder="Pays *" value={form.country} onChange={handleChange} required className="input" />
        <input name="region" placeholder="Région *" value={form.region} onChange={handleChange} required className="input" />
      </div>

      <textarea name="description" placeholder="Description complète *" value={form.description} onChange={handleChange} required className="input" rows={3} />
      <textarea name="shortDescription" placeholder="Description courte *" value={form.shortDescription} onChange={handleChange} required className="input" rows={2} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input type="number" name="rating" placeholder="Note (0-5)" value={form.rating} onChange={handleChange} min={0} max={5} step={0.1} className="input" />
        <input type="number" name="lat" placeholder="Latitude" value={form.coordinates.lat} onChange={handleCoord} className="input" />
        <input type="number" name="lng" placeholder="Longitude" value={form.coordinates.lng} onChange={handleCoord} className="input" />
      </div>

      {/* Attractions */}
      <div>
        <label className="label">Points d'intérêt</label>
        {form.topAttractions.map((attr, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={attr} onChange={(e) => handleArray(form.topAttractions, (v) => setForm({ ...form, topAttractions: v }), i, e.target.value)} className="input flex-1" />
            <button type="button" onClick={() => removeArray(form.topAttractions, (v) => setForm({ ...form, topAttractions: v }), i)} className="btn-icon"><Minus size={14} /></button>
          </div>
        ))}
        <button type="button" onClick={() => addArray(form.topAttractions, (v) => setForm({ ...form, topAttractions: v }))} className="btn-link"><Plus size={14} /> Ajouter</button>
      </div>

      {/* Tags */}
      <div>
        <label className="label">Tags</label>
        {form.tags.map((tag, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={tag} onChange={(e) => handleArray(form.tags, (v) => setForm({ ...form, tags: v }), i, e.target.value)} className="input flex-1" />
            <button type="button" onClick={() => removeArray(form.tags, (v) => setForm({ ...form, tags: v }), i)} className="btn-icon"><Minus size={14} /></button>
          </div>
        ))}
        <button type="button" onClick={() => addArray(form.tags, (v) => setForm({ ...form, tags: v }))} className="btn-link"><Plus size={14} /> Ajouter</button>
      </div>

      {/* Image */}
      <div>
        {preview && <img src={preview} alt="preview" className="h-32 rounded mb-2 object-cover" />}
        <label className="btn-secondary">
          <Upload size={16} className="mr-2" />
          {preview ? 'Changer image' : 'Ajouter image'}
          <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
        </label>
      </div>

      <button type="submit" className="btn-primary w-full">{initial ? 'Modifier' : 'Créer'}</button>
    </form>
  );
};

export default DestinationFormModal;