import React, { useState } from 'react';

export function CrownedLionEmblem({
  className = 'w-11 h-11',
  alt = 'Emblema do Leão Coroado — Léo Garcia Brasões',
}: {
  className?: string;
  alt?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label={alt}
      >
        <path
          d="M16 14C10 22 9 36 16 47C21 54 27 57 32 58C37 57 43 54 48 47C55 36 54 22 48 14"
          stroke="#D8B66A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M22 21L26 14L32 19L38 14L42 21H22Z"
          stroke="#D8B66A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="34" r="9" stroke="#B58A3B" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-full ${className}`}>
      <img
        src="/assets/optimized/logo-leao-coroado.webp"
        alt={alt}
        width={160}
        height={143}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain mix-blend-lighten scale-110 select-none"
      />
    </div>
  );
}

export function FleurDeLisDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[#B58A3B]/60 to-[#B58A3B]" />
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 text-[#D8B66A] shrink-0"
      >
        <path
          d="M16 3C13.8 7.2 13.4 11.4 15.2 15.2C12.2 11.5 7.8 11.8 6.4 15.4C5.4 18 7.2 20.5 9.8 20.2C11.9 20 13.5 18.6 14.3 17H11.5V19.2H20.5V17H17.7C18.5 18.6 20.1 20 22.2 20.2C24.8 20.5 26.6 18 25.6 15.4C24.2 11.8 19.8 11.5 16.8 15.2C18.6 11.4 18.2 7.2 16 3Z"
          fill="currentColor"
        />
        <path
          d="M14.5 20.5H17.5L16.7 26.5L16 28.5L15.3 26.5L14.5 20.5Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent via-[#B58A3B]/60 to-[#B58A3B]" />
    </div>
  );
}

export function DiamondDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-[#B58A3B]/80 to-transparent" />
      <span className="w-2 h-2 rotate-45 border border-[#D8B66A] bg-[#100A06]" />
      <span className="h-px flex-1 bg-gradient-to-r from-[#B58A3B]/60 to-transparent" />
    </div>
  );
}

export function BaroqueCornerOrnament({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const transforms: Record<typeof position, string> = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3 -scale-x-100',
    'bottom-left': 'bottom-3 left-3 -scale-y-100',
    'bottom-right': 'bottom-3 right-3 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute w-10 h-10 sm:w-20 sm:h-20 text-[#B58A3B]/65 ${transforms[position]}`}
    >
      <path
        d="M4 88V24C4 12.954 12.954 4 24 4H88"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M12 72V28C12 19.163 19.163 12 28 12H72"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.6"
      />
      <path
        d="M12 42C18 39 22 33 22 25C22 19 27 14 33 14C39 14 43 18 41 24C39 29 33 30 30 26"
        stroke="#D8B66A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M42 12C39 18 33 22 25 22C19 22 14 27 14 33C14 39 18 43 24 41C29 39 30 33 26 30"
        stroke="#D8B66A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="2.5" fill="#D8B66A" />
    </svg>
  );
}

export function WhatsAppGoldIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75a9.71 9.71 0 0 1-4.625-1.164L2.5 21.75l1.204-4.748A9.71 9.71 0 0 1 2.25 12c0-5.385 4.365-9.75 9.75-9.75Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.75 14.32c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.02-.15.17-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.59-1.41-.8-1.93-.21-.51-.43-.44-.59-.45h-.5c-.17 0-.46.07-.69.33-.24.26-.91.89-.91 2.17s.93 2.52 1.06 2.69c.13.18 1.84 2.81 4.45 3.93.62.27 1.11.43 1.49.55.62.2 1.19.17 1.64.1.5-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3Z"
        fill="currentColor"
      />
    </svg>
  );
}
