import { ImageResponse } from 'next/og';
export const alt = 'Unique Lab — Engineering Digital Possibilities';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: '#080d18',
        color: '#f8fafc',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 70,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 40, letterSpacing: -2 }}>
        unique<span style={{ color: '#a997ff' }}>lab.</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: 90,
          fontSize: 76,
          lineHeight: 1.1,
          letterSpacing: -3,
        }}
      >
        <span>Engineering digital</span>
        <span style={{ color: '#a997ff' }}>possibilities.</span>
      </div>
      <div style={{ display: 'flex', marginTop: 'auto', fontSize: 23, color: '#94a3b8' }}>
        Web · Software · Mobile
      </div>
    </div>,
    size,
  );
}
