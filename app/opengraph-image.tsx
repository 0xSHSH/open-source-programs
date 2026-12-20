import { ImageResponse } from 'next/og';
import { siteConfig } from '@/constants';
import { getProgramStats } from '@/lib/programs';

export const alt = siteConfig.name + ' - ' + siteConfig.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const stats = getProgramStats();

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#111213',
          color: '#fafafa',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: 28, color: '#34d399' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: '#34d399',
              color: '#111213',
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            OS
          </div>
          {siteConfig.name}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Open source programs and internships for 2026–2027
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#a1a1aa' }}>
            {stats.total + ' programs \u00b7 ' + stats.paid + ' paid \u00b7 ' + stats.organizations + ' organizations'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '32px', fontSize: 24, color: '#a1a1aa' }}>
          <div style={{ display: 'flex' }}>Deadlines</div>
          <div style={{ display: 'flex' }}>Stipends</div>
          <div style={{ display: 'flex' }}>Curated resources</div>
          <div style={{ display: 'flex' }}>Contributor roadmap</div>
        </div>
      </div>
    ),
    size,
  );
}
