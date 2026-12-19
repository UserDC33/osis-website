import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import galleryData from '../../data/gallery.json';

function PhotoStrip() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // Ensure data is loaded; gallery.json is static so we can assign directly
    setItems(galleryData);
  }, []);

  return (
    <section className="mt-12">
      <p className="eyebrow">GALERI DOKUMENTASI</p>
      <div className="overflow-x-auto whitespace-nowrap">
        {items.map(item => (
          <div
            key={item.id}
            className="inline-block h-48 w-32 rounded-lg object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
            style={{ marginRight: '8px' }}
            onClick={() => {
              // Optional: navigate to detail page or lightbox
              // For now just alert
              alert(`Detail: ${item.title}`);
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="object-cover w-full h-full rounded"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default PhotoStrip;