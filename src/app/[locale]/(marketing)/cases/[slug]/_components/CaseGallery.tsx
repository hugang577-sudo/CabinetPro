'use client';

import Image from 'next/image';
import { useState } from 'react';

export const CaseGallery = (props: { images: string[]; alt: string }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="mt-6">
      {/* Main image */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-brand-100">
        <Image
          src={props.images[selected] ?? props.images[0] ?? ''}
          alt={`${props.alt} - ${selected + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {props.images.map((img, index) => (
          <button
            key={img}
            type="button"
            onClick={() => {
              setSelected(index);
            }}
            className={`relative size-20 shrink-0 overflow-hidden rounded-lg transition sm:size-24 ${
              selected === index
                ? 'ring-2 ring-brand-500 ring-offset-2'
                : 'opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={img}
              alt={`${props.alt} thumbnail ${index + 1}`}
              fill
              sizes="96px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};
