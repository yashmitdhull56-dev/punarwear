import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const departments = [
  {
    name: 'Ethnic & Sarees',
    sub: 'Chanderi, Banarasi, Festive Kurtas',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=80',
    href: '/browse?category=Ethnic',
  },
  {
    name: 'Women',
    sub: 'Linen Blazers, Trousers, Dresses',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=80',
    href: '/browse?category=Women',
  },
  {
    name: 'Men',
    sub: 'Khadi Shirts, Raw Denim, Jackets',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700&auto=format&fit=crop&q=80',
    href: '/browse?category=Men',
  },
  {
    name: 'Vintage',
    sub: 'Handwoven Shawls, Heritage Silks',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=700&auto=format&fit=crop&q=80',
    href: '/browse?category=Vintage',
  },
  {
    name: 'Under ₹500',
    sub: 'Verified Thrift Finds',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700&auto=format&fit=crop&q=80',
    href: '/browse?priceMax=500',
    accent: true,
  },
];

export const CategoryTiles: React.FC = () => {
  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8553D]">Curated Departments</span>
            <h2 className="font-serif-brand text-2xl sm:text-4xl text-[#222222] mt-1 tracking-tight">Shop by Category</h2>
          </div>
          <Link
            href="/browse"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#1F4D3A] hover:text-[#163B2C] transition-colors"
          >
            <span>All Departments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {departments.map((dept) => (
            <Link
              key={dept.name}
              href={dept.href}
              className="group block relative overflow-hidden bg-[#1A1A1A] img-zoom"
              style={{ aspectRatio: '3/4' }}
            >
              <Image
                src={dept.image}
                alt={dept.name}
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover object-center"
              />
              {/* Gradient */}
              <div className={`absolute inset-0 overlay-dark-mid transition-opacity duration-300 ${dept.accent ? 'bg-[#C8553D]/60 mix-blend-multiply' : ''}`} />

              {/* Text */}
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="font-serif-brand text-sm sm:text-base font-bold leading-tight">{dept.name}</h3>
                <p className="text-[10px] text-white/70 mt-0.5 line-clamp-1 font-light">{dept.sub}</p>
              </div>

              {/* Hover border accent */}
              <div className="absolute inset-0 ring-inset ring-0 group-hover:ring-2 group-hover:ring-white/30 transition-all duration-300 pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
