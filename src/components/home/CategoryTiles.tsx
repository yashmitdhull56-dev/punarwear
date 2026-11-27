import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const CategoryTiles: React.FC = () => {
  const categories = [
    {
      name: 'Ethnic & Festive',
      desc: 'Handloom sarees, kurtas, dupattas & anarkalis',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Ethnic',
      itemsCount: '48 items',
    },
    {
      name: 'Women',
      desc: 'Linen blazers, wrap dresses, tailored trousers',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Women',
      itemsCount: '65 items',
    },
    {
      name: 'Men',
      desc: 'Casual shirts, raw denim, khadi kurtas & jackets',
      image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Men',
      itemsCount: '42 items',
    },
    {
      name: 'Vintage & Archival',
      desc: 'Kashmiri shawls, 90s denim, rare handlooms',
      image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Vintage',
      itemsCount: '28 items',
    },
    {
      name: 'Kids & Junior',
      desc: 'Organic cotton rompers, ethnic sets & dungarees',
      image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Kids',
      itemsCount: '19 items',
    },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
        <div>
          <span className="text-xs uppercase tracking-wider text-terracotta font-semibold">
            Curated Categories
          </span>
          <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal mt-1">
            Browse by Department
          </h2>
        </div>
        <Link href="/browse" className="text-sm font-medium text-forest hover:underline">
          View All Departments →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        {categories.map((cat, idx) => (
          <Link
            key={cat.name}
            href={cat.href}
            className={`group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-200 border border-warm shadow-xs hover:shadow-md transition-all ${
              idx === 0 ? 'col-span-2 md:col-span-1' : ''
            }`}
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Label info */}
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[10px] text-white/80 font-mono block mb-0.5">
                {cat.itemsCount}
              </span>
              <h3 className="font-serif-brand text-base sm:text-lg font-bold leading-tight group-hover:text-emerald-200 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-white/70 line-clamp-1 mt-0.5 hidden sm:block">
                {cat.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

