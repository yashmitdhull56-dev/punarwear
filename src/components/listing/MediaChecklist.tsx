'use client';

import React from 'react';
import Image from 'next/image';
import { RawMediaChecklist } from '@/types';
import { CheckCircle2, Circle, Upload, Video, Camera, Sparkles } from 'lucide-react';

interface MediaChecklistProps {
  media: RawMediaChecklist;
  onChange: (updated: RawMediaChecklist) => void;
}

export const MediaChecklist: React.FC<MediaChecklistProps> = ({ media, onChange }) => {
  const items = [
    {
      id: 'frontPhoto',
      title: '1. Front Photo',
      desc: 'Full garment laid flat or hanging in daylight',
      value: media.frontPhoto,
      type: 'image',
    },
    {
      id: 'backPhoto',
      title: '2. Back Photo',
      desc: 'Clear view of garment back and reverse seams',
      value: media.backPhoto,
      type: 'image',
    },
    {
      id: 'brandTagPhoto',
      title: '3. Brand & Size Tag',
      desc: 'Readable label showing brand, size, care tags',
      value: media.brandTagPhoto,
      type: 'image',
    },
    {
      id: 'flawOrProofPhoto',
      title: '4. Flaw or "No-Flaws" Proof',
      desc: 'Close-up of any stain/tear, OR clean hem proof',
      value: media.flawOrProofPhoto,
      type: 'image',
    },
    {
      id: 'naturalLightVideo',
      title: '5. Natural Light Video (10-30s)',
      desc: 'Continuous clip showing fabric movement and authentic color',
      value: media.naturalLightVideo,
      type: 'video',
    },
  ];

  const completedCount = items.filter((item) => Boolean(item.value)).length;
  const isComplete = completedCount === 5;

  const handleSimulateFill = () => {
    onChange({
      frontPhoto: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800',
      backPhoto: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
      brandTagPhoto: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      flawOrProofPhoto: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
      naturalLightVideo: 'https://assets.mixkit.co/videos/preview/mixkit-folds-of-a-cotton-shirt-under-daylight-41885-large.mp4',
    });
  };

  const handleFieldChange = (key: keyof RawMediaChecklist, val: string) => {
    onChange({
      ...media,
      [key]: val,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-warm">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base text-charcoal">Raw Media Checklist</h3>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                isComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}
            >
              {completedCount} of 5 required completed
            </span>
          </div>
          <p className="text-xs text-charcoal-muted mt-0.5">
            All 5 uploads are mandatory before your listing can be submitted for review.
          </p>
        </div>

        {/* Convenient Quick Fill Button for testing */}
        <button
          type="button"
          onClick={handleSimulateFill}
          className="inline-flex items-center gap-1.5 text-xs text-forest bg-forest-light hover:bg-[#D5E5DE] px-3 py-1.5 rounded-full font-medium transition-colors w-fit"
        >
          <Sparkles className="w-3.5 h-3.5 text-terracotta" />
          <span>Auto-fill Sample Media</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => {
          const isUploaded = Boolean(item.value);
          const isVideo = item.type === 'video';

          return (
            <div
              key={item.id}
              className={`p-3.5 rounded-xl border transition-all ${
                isUploaded ? 'border-emerald-300 bg-emerald-50/30' : 'border-warm bg-[#FDFBF7]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-start gap-2">
                  {isUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-charcoal-light flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-charcoal">{item.title}</h4>
                    <p className="text-[11px] text-charcoal-muted leading-tight">{item.desc}</p>
                  </div>
                </div>

                {isVideo ? (
                  <Video className="w-4 h-4 text-forest flex-shrink-0" />
                ) : (
                  <Camera className="w-4 h-4 text-forest flex-shrink-0" />
                )}
              </div>

              {/* Upload or Preview block */}
              {isUploaded ? (
                <div className="relative mt-2 aspect-video rounded-lg overflow-hidden border border-warm bg-black">
                  {isVideo ? (
                    <video src={item.value} className="w-full h-full object-cover" controls playsInline />
                  ) : (
                    <Image
                      src={item.value}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleFieldChange(item.id as keyof RawMediaChecklist, '')}
                    className="absolute top-1.5 right-1.5 bg-black/70 hover:bg-black text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <div className="mt-2 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={isVideo ? 'Video URL or mp4 link...' : 'Photo URL (or click browse)...'}
                      value={item.value || ''}
                      onChange={(e) => handleFieldChange(item.id as keyof RawMediaChecklist, e.target.value)}
                      className="flex-1 text-xs bg-white border border-warm rounded-lg px-2.5 py-1.5 text-charcoal placeholder-charcoal-light focus:outline-none focus:border-forest"
                    />
                    <label className="cursor-pointer bg-forest text-white p-2 rounded-lg hover:bg-forest-hover transition-colors touch-target flex items-center justify-center">
                      <Upload className="w-4 h-4" />
                      <input
                        type="file"
                        accept={isVideo ? 'video/*' : 'image/*'}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = URL.createObjectURL(file);
                            handleFieldChange(item.id as keyof RawMediaChecklist, url);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

