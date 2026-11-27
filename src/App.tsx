import { useEffect, useState } from 'react';
import { CatalogManagerModal } from './components/CatalogManagerModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrderFormModal } from './components/OrderFormModal';
import { ProductModal } from './components/ProductModal';
import { DEFAULT_PRODUCTS } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPages';
import {
  CatalogFilterCategory,
  ColorOption,
  PageRoute,
  Product,
} from './types/shop';

const PRODUCTS_STORAGE_KEY = 'dar_ziyouf_products_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('accueil');
  const [catalogCategory, setCatalogCategory] =
    useState<CatalogFilterCategory>('Tous');

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default products
    }
    return DEFAULT_PRODUCTS;
  });

  const [orderFormState, setOrderFormState] = useState<{
    isOpen: boolean;
    product?: Product | null;
    color?: ColorOption;
    quantity?: number;
  }>({ isOpen: false });

  const [isCatalogManagerOpen, setIsCatalogManagerOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<{
    product: Product;
    initialColor?: ColorOption;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  const handleNavigate = (
    page: PageRoute,
    presetCategory?: CatalogFilterCategory
  ) => {
    setCurrentPage(page);
    if (presetCategory) {
      setCatalogCategory(presetCategory);
    } else if (page === 'nouveautes') {
      setCatalogCategory('Nouveautés');
    } else if (page === 'collection' && !presetCategory) {
      setCatalogCategory('Tous');
    }
  };

  const handleOpenOrderForm = (
    product?: Product,
    color?: ColorOption,
    quantity: number = 1
  ) => {
    setOrderFormState({
      isOpen: true,
      product: product || null,
      color,
      quantity,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#3A281E]">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        onOpenOrderForm={() => handleOpenOrderForm()}
      />

      <main className="flex-1">
        {currentPage === 'accueil' && (
          <HomePage
            products={products}
            onNavigate={handleNavigate}
            onOrderProduct={handleOpenOrderForm}
            onSelectProduct={(product, initialColor) =>
              setActiveProductModal({ product, initialColor })
            }
          />
        )}

        {currentPage === 'collection' && (
          <CatalogPage
            products={products}
            selectedCategory={catalogCategory}
            onSelectCategory={setCatalogCategory}
            onOrderProduct={handleOpenOrderForm}
            onSelectProduct={(product, initialColor) =>
              setActiveProductModal({ product, initialColor })
            }
          />
        )}

        {currentPage === 'nouveautes' && (
          <CatalogPage
            products={products}
            selectedCategory={catalogCategory}
            onSelectCategory={setCatalogCategory}
            onOrderProduct={handleOpenOrderForm}
            onSelectProduct={(product, initialColor) =>
              setActiveProductModal({ product, initialColor })
            }
            headingOverride="Nouveautés Dar Ziyouf"
            subtitleOverride="Nos dernières créations de la saison : soie de Médine, voiles brodés au fil d'or et modal satiné."
          />
        )}

        {currentPage === 'apropos' && (
          <AboutPage onNavigate={(page) => handleNavigate(page)} />
        )}

        {currentPage === 'contact' && <ContactPage />}

        {(currentPage === 'cgv' || currentPage === 'confidentialite') && (
          <LegalPage
            mode={currentPage}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenCatalogManager={() => setIsCatalogManagerOpen(true)}
      />

      <FloatingWhatsApp />

      <OrderFormModal
        isOpen={orderFormState.isOpen}
        onClose={() => setOrderFormState({ isOpen: false })}
        products={products}
        initialProduct={orderFormState.product}
        initialColor={orderFormState.color}
        initialQuantity={orderFormState.quantity}
      />

      <ProductModal
        product={activeProductModal?.product || null}
        initialColor={activeProductModal?.initialColor}
        onClose={() => setActiveProductModal(null)}
        onOrderProduct={handleOpenOrderForm}
      />

      <CatalogManagerModal
        isOpen={isCatalogManagerOpen}
        onClose={() => setIsCatalogManagerOpen(false)}
        products={products}
        onUpdateProducts={setProducts}
        onResetDefaults={() => setProducts(DEFAULT_PRODUCTS)}
      />
    </div>
  );
}
