import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export const CategoryTiles: React.FC = () => {
  const departments = [
    {
      name: 'Ethnic & Sarees',
      sub: 'Chanderi, Banarasi, Festive Kurtas',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Ethnic',
    },
    {
      name: 'Women Western',
      sub: 'Linen Blazers, Trousers, Dresses',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Women',
    },
    {
      name: 'Men Essentials',
      sub: 'Khadi Shirts, Raw Denim, Jackets',
      image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Men',
    },
    {
      name: 'Vintage & Archival',
      sub: 'Handwoven Shawls, Heritage Silks',
      image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80',
      href: '/browse?category=Vintage',
    },
    {
      name: 'Curated Under ₹500',
      sub: 'Verified Quality Daily Thrift',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80',
      href: '/browse?priceMax=500',
    },
  ];

  return (
    <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E6E1D8] gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8553D]">
            Curated Departments
          </span>
          <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#222222] mt-1">
            Shop by Category
          </h2>
        </div>
        <Link
          href="/browse"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#1F4D3A] hover:text-[#163B2C] transition-colors"
        >
          <span>View All Departments</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        {departments.map((dept) => (
          <Link
            key={dept.name}
            href={dept.href}
            className="group block relative overflow-hidden bg-[#F5F2EC] border border-[#E0DCD3] hover:border-[#1F4D3A] transition-colors"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={dept.image}
                alt={dept.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 inset-x-0 p-3.5 text-white space-y-0.5">
                <h3 className="font-serif-brand text-sm sm:text-base font-bold leading-tight">
                  {dept.name}
                </h3>
                <p className="text-[10px] text-white/80 line-clamp-1 font-sans">
                  {dept.sub}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
