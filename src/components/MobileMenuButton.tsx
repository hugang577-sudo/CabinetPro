'use client';

import { useState } from 'react';

export const MobileMenuButton = (props: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
        }}
        className="flex size-10 items-center justify-center rounded-md text-brand-700 md:hidden"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      {open && (
        <nav
          aria-label="Mobile menu"
          className="absolute top-full left-0 w-full border-b border-brand-100 bg-white p-4 shadow-lg md:hidden"
        >
          {props.children}
        </nav>
      )}
    </>
  );
};
