'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { RawMediaChecklist } from '@/types';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface ProductGalleryProps {
  media: RawMediaChecklist;
  title: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ media, title }) => {
  const images = [
    { label: 'Front View', url: media.frontPhoto },
    { label: 'Back View', url: media.backPhoto },
    { label: 'Brand & Size Tag', url: media.brandTagPhoto },
    { label: 'Flaw / Proof Close-up', url: media.flawOrProofPhoto },
    ...(media.extraPhotos || []).map((url, i) => ({ label: `Extra Photo ${i + 1}`, url })),
  ].filter((item) => Boolean(item.url));

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 0) {
    return <div className="aspect-[3/4] bg-neutral-100 rounded-2xl flex items-center justify-center">No images available</div>;
  }

  return (
    <div className="space-y-3">
      {/* Main Image Stage */}
      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#F5F2EC] border border-warm group">
        <Image
          src={images[currentIndex].url}
          alt={`${title} - ${images[currentIndex].label}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-all duration-300"
        />

        {/* Media Label Pill */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-charcoal border border-warm/80 shadow-sm">
          {images[currentIndex].label}
        </div>

        {/* Counter */}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full font-mono">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Prev / Next controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-sm transition-all sm:opacity-0 group-hover:opacity-100 touch-target flex items-center justify-center"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-sm transition-all sm:opacity-0 group-hover:opacity-100 touch-target flex items-center justify-center"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {images.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`relative w-16 h-20 sm:w-20 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
              currentIndex === idx ? 'border-forest ring-1 ring-forest' : 'border-warm opacity-70 hover:opacity-100'
            }`}
          >
            <Image
              src={item.url}
              alt={item.label}
              fill
              sizes="80px"
              className="object-cover object-center"
            />
            <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center py-0.5 truncate px-1">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

