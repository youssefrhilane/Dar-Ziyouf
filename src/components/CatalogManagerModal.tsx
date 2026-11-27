import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Product, ProductCategory } from '../types/shop';
import { formatMad } from '../utils/whatsapp';

interface CatalogManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProducts: (next: Product[]) => void;
  onResetDefaults: () => void;
}

const IMAGE_PRESETS: { label: string; url: string }[] = [
  {
    label: 'Soie & Champagne',
    url: '/src/assets/images/scarf_soie_medine_1795789029158.jpg',
  },
  {
    label: 'Mousseline Nude & Taupe',
    url: '/src/assets/images/scarf_mousseline_nude_1795789030076.jpg',
  },
  {
    label: 'Modal Espresso & Caramel',
    url: '/src/assets/images/scarf_modal_espresso_1795789030541.jpg',
  },
  {
    label: "Voile Brodé Fil d'Or",
    url: '/src/assets/images/scarf_brode_fete_1795789030817.jpg',
  },
  {
    label: 'Coton Froissé Naturel',
    url: '/src/assets/images/scarf_coton_quotidien_1795789031254.jpg',
  },
];

export function CatalogManagerModal({
  isOpen,
  onClose,
  products,
  onUpdateProducts,
  onResetDefaults,
}: CatalogManagerModalProps) {
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<ProductCategory>('Foulards élégants');
  const [newPrice, setNewPrice] = useState('150');
  const [newFabric, setNewFabric] = useState('Soie de Médine');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState(IMAGE_PRESETS[0].url);

  if (!isOpen) return null;

  const handlePriceChange = (id: string, value: string) => {
    const parsed = Math.max(0, Number(value) || 0);
    onUpdateProducts(
      products.map((p) => (p.id === id ? { ...p, priceMad: parsed } : p))
    );
  };

  const handleToggleStock = (id: string) => {
    onUpdateProducts(
      products.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleToggleNew = (id: string) => {
    onUpdateProducts(
      products.map((p) =>
        p.id === id ? { ...p, isNewArrival: !p.isNewArrival } : p
      )
    );
  };

  const handleDelete = (id: string) => {
    onUpdateProducts(products.filter((p) => p.id !== id));
  };

  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const price = Math.max(10, Number(newPrice) || 150);

    const created: Product = {
      id: `dz-custom-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      priceMad: price,
      description:
        newDesc.trim() ||
        'Foulard sélectionné avec soin par Dar Ziyouf pour son drapé élégant et son confort durable.',
      fabric: newFabric.trim() || 'Tissu sélectionné',
      dimensions: '190 × 75 cm',
      image: newImage,
      colors: [
        { name: 'Beige Crème', hex: '#E3D5C1' },
        { name: 'Blanc Cassé', hex: '#F4EFE6' },
        { name: 'Marron Espresso', hex: '#4A3326' },
      ],
      isBestSeller: false,
      isNewArrival: true,
      inStock: true,
    };

    onUpdateProducts([created, ...products]);
    setNewName('');
    setNewDesc('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#261A13]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Gestion simple du catalogue et des prix"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5DDD0]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#3A281E]">
              Gestion des produits et des prix
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#6E5A4F]">
              Modifiez instantanément les tarifs en MAD, la disponibilité ou
              ajoutez de nouveaux foulards dans votre boutique locale.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le gestionnaire"
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F3EEE6] rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Add New Scarf Form */}
        <form
          onSubmit={handleAddProduct}
          className="mt-6 p-5 bg-[#F3EEE6] border border-[#E5DDD0] rounded-sm space-y-4"
        >
          <h3 className="text-sm font-semibold text-[#3A281E]">
            Ajouter un nouveau foulard
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nom du foulard"
              className="px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
              className="px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm"
            >
              <option value="Foulards classiques">Foulards classiques</option>
              <option value="Foulards élégants">Foulards élégants</option>
              <option value="Hijabs">Hijabs</option>
              <option value="Accessoires">Accessoires</option>
            </select>
            <input
              type="number"
              min="10"
              required
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="Prix (MAD)"
              className="px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm tabular-nums"
            />
            <select
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm"
            >
              {IMAGE_PRESETS.map((img) => (
                <option key={img.label} value={img.url}>
                  Photo : {img.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newFabric}
              onChange={(e) => setNewFabric(e.target.value)}
              placeholder="Matière (ex. Soie de Médine)"
              className="px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm"
            />
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Courte description"
              className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-[#E5DDD0] rounded-sm"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Ajouter au catalogue</span>
            </button>
          </div>
        </form>

        {/* Product List Table */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#3A281E]">
              Produits actuels ({products.length})
            </h3>
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#936E38] hover:text-[#3A281E] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Réinitialiser le catalogue d’origine</span>
            </button>
          </div>

          <div className="border border-[#E5DDD0] rounded-sm divide-y divide-[#E5DDD0]">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-sm border border-[#E5DDD0] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#3A281E] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6E5A4F]">
                      {product.category} · {formatMad(product.priceMad)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#6E5A4F]">
                    <span>Prix (MAD)</span>
                    <input
                      type="number"
                      min="1"
                      value={product.priceMad}
                      onChange={(e) =>
                        handlePriceChange(product.id, e.target.value)
                      }
                      className="w-20 px-2 py-1 text-xs bg-white border border-[#E5DDD0] rounded-sm text-[#3A281E] tabular-nums"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => handleToggleNew(product.id)}
                    className={`px-2.5 py-1 text-xs rounded-sm border cursor-pointer ${
                      product.isNewArrival
                        ? 'bg-[#F3EEE6] border-[#B48A4E] text-[#3A281E] font-medium'
                        : 'bg-white border-[#E5DDD0] text-[#6E5A4F]'
                    }`}
                  >
                    Nouveauté
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleStock(product.id)}
                    className={`px-2.5 py-1 text-xs rounded-sm border cursor-pointer ${
                      product.inStock
                        ? 'bg-[#FAF8F4] border-[#E5DDD0] text-[#3A281E]'
                        : 'bg-[#FBF2F2] border-[#E6C5C5] text-[#8B3A3A]'
                    }`}
                  >
                    {product.inStock ? 'En stock' : 'Épuisé'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(product.id)}
                    aria-label={`Supprimer ${product.name}`}
                    className="p-1.5 text-[#6E5A4F] hover:text-[#8B3A3A] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
