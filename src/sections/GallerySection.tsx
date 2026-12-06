import { GALLERY_CATEGORIES } from '../data/gallery';
import { useGallery } from '../hooks/useGallery';

export function GallerySection() {
  const {
    activeCategory,
    setActiveCategory,
    filteredItems,
    selectedItem,
    openItem,
    closeItem
  } = useGallery();

  return (
    <section id="galeri" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Galeri Karya Fotografi</h2>
            <p className="section-lead">
              Amati penerapan teknik cahaya, kecepatan rana, dan ruang tajam pada contoh karya nyata. Klik foto untuk melihat catatan tekniknya.
            </p>
          </div>
        </div>

        <div className="gallery-filters" role="group" aria-label="Filter kategori galeri">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`btn-secondary ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => openItem(item)}
            >
              <img
                src={item.image}
                width={800}
                height={600}
                loading="lazy"
                alt={item.alt}
              />
              <div className="gallery-card-body">
                <span className="gallery-card-tag">{item.technique}</span>
                <h3>{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="gallery-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={closeItem}
        >
          <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedItem.image}
              width={800}
              height={600}
              alt={selectedItem.alt}
            />
            <div className="gallery-modal-info">
              <span className="gallery-card-tag">{selectedItem.technique}</span>
              <h3 id="gallery-modal-title">{selectedItem.title}</h3>
              <p>{selectedItem.description}</p>
              <button type="button" className="btn-primary" onClick={closeItem}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
