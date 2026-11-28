'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { RawMediaChecklist } from '@/types';
import { CheckCircle2, Upload, Video, Camera, Loader2, X } from 'lucide-react';
import { uploadMediaFile } from '@/lib/supabase/storage';

interface MediaChecklistProps {
  media: RawMediaChecklist;
  onChange: (updated: RawMediaChecklist) => void;
}

export const MediaChecklist: React.FC<MediaChecklistProps> = ({ media, onChange }) => {
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const items = [
    {
      id: 'frontPhoto',
      title: 'Front View',
      desc: 'Laid flat or hanging in daylight',
      value: media.frontPhoto,
      type: 'image',
    },
    {
      id: 'backPhoto',
      title: 'Back View',
      desc: 'Reverse seams & hem overview',
      value: media.backPhoto,
      type: 'image',
    },
    {
      id: 'brandTagPhoto',
      title: 'Brand & Size Tag',
      desc: 'Readable label & wash care tag',
      value: media.brandTagPhoto,
      type: 'image',
    },
    {
      id: 'flawOrProofPhoto',
      title: 'Flaw / Clean Proof',
      desc: 'Close-up of wear, or clean hem',
      value: media.flawOrProofPhoto,
      type: 'image',
    },
    {
      id: 'naturalLightVideo',
      title: '10–30s Daylight Video',
      desc: 'Authentic drape & true fabric color',
      value: media.naturalLightVideo,
      type: 'video',
    },
  ];

  const completedCount = items.filter((item) => Boolean(item.value)).length;
  const isComplete = completedCount === 5;

  const handleFieldChange = (key: keyof RawMediaChecklist, val: string) => {
    onChange({
      ...media,
      [key]: val,
    });
  };

  const handleFileUpload = async (key: keyof RawMediaChecklist, file: File) => {
    try {
      setUploadingField(key);
      const uploadedUrl = await uploadMediaFile(file, 'listing-media');
      handleFieldChange(key, uploadedUrl);
    } catch (err) {
      console.error('File upload failed:', err);
      alert('Upload failed. Please check the file and try again.');
    } finally {
      setUploadingField(null);
    }
  };

  return (
    <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 space-y-4">
      {/* Header status bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E6E1D8]">
        <div>
          <h3 className="font-serif-brand text-base font-bold text-[#222222]">
            Mandatory Daylight Media (4 Photos + 1 Video)
          </h3>
          <p className="text-xs text-[#666666] mt-0.5">
            Raw daylight capture guarantees buyer confidence. No filters, no stock images.
          </p>
        </div>
        <div
          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px] ${
            isComplete
              ? 'bg-[#EBF3EF] text-[#1F4D3A] border border-[#1F4D3A]/20'
              : 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
          }`}
        >
          {completedCount}/5 Complete
        </div>
      </div>

      {/* 5-Item Upload Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {items.map((item, idx) => {
          const isUploaded = Boolean(item.value);
          const isVideo = item.type === 'video';
          const isUploading = uploadingField === item.id;

          return (
            <div
              key={item.id}
              className={`relative flex flex-col justify-between border transition-all ${
                isUploaded
                  ? 'border-[#1F4D3A] bg-white'
                  : 'border-[#D9D4CB] bg-[#FAF7F2] hover:border-[#222222]'
              }`}
            >
              {/* Media Preview or Upload Target */}
              {isUploaded ? (
                <div className="relative aspect-[3/4] overflow-hidden bg-black group">
                  {isVideo ? (
                    <video src={item.value} className="w-full h-full object-cover" controls playsInline />
                  ) : (
                    <Image
                      src={item.value}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleFieldChange(item.id as keyof RawMediaChecklist, '')}
                    className="absolute top-1.5 right-1.5 bg-black/80 hover:bg-black text-white p-1 rounded-[2px] text-xs transition-colors"
                    title="Remove"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 bg-black/70 text-white text-[9px] tracking-widest uppercase font-semibold text-center py-0.5">
                    Verified
                  </div>
                </div>
              ) : (
                <label className="flex-1 flex flex-col items-center justify-center p-3 text-center cursor-pointer min-h-[140px] hover:bg-white transition-colors">
                  {isUploading ? (
                    <div className="space-y-1 flex flex-col items-center">
                      <Loader2 className="w-5 h-5 text-[#1F4D3A] animate-spin" />
                      <span className="text-[10px] text-[#1F4D3A] font-semibold">Uploading...</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5 flex flex-col items-center">
                      <div className="w-7 h-7 rounded-sm bg-white border border-[#D9D4CB] flex items-center justify-center text-[#1F4D3A]">
                        {isVideo ? <Video className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-[11px] font-bold text-[#222222] leading-tight">
                        {item.title}
                      </span>
                      <span className="text-[9px] text-[#777777] line-clamp-2">
                        {item.desc}
                      </span>
                      <span className="text-[9px] font-bold text-[#1F4D3A] uppercase tracking-wider pt-1 underline">
                        Upload
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept={isVideo ? 'video/*' : 'image/*'}
                    disabled={isUploading}
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleFileUpload(item.id as keyof RawMediaChecklist, file);
                      }
                    }}
                  />
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
