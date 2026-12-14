'use client';

import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  size?: number;
  showAdminBadge?: boolean;
}

export default function BrandLogo({ size = 40, showAdminBadge = false }: BrandLogoProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <Image
        src="/logo.svg"
        alt="Fisho Demo Logo"
        width={size}
        height={size}
        unoptimized
        style={{
          height: `${size}px`,
          width: `${size}px`,
          borderRadius: '10px',
          display: 'block',
          flexShrink: 0,
        }}
      />
      <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-white)' }}>
        Fisho
      </span>
      {showAdminBadge && (
        <span
          style={{
            fontSize: '12px',
            verticalAlign: 'middle',
            backgroundColor: 'var(--primary-glow)',
            color: 'var(--primary-color)',
            padding: '2px 8px',
            borderRadius: '4px',
            marginLeft: '2px',
          }}
        >
          অ্যাডমিন
        </span>
      )}
    </span>
  );
}
