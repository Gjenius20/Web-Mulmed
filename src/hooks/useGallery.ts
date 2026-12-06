import { useEffect, useState } from 'react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem
} from '../data/gallery';

export function useGallery() {
  const [activeCategory, setActiveCategory] = useState<'Semua' | GalleryCategory>('Semua');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return {
    activeCategory,
    setActiveCategory,
    filteredItems,
    selectedItem,
    openItem: setSelectedItem,
    closeItem: () => setSelectedItem(null)
  };
}
