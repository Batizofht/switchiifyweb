import { ProductSection } from './ProductSection';
import { videos } from '@/lib/media';

export function GemingarSection() {
  return (
    <ProductSection
      eyebrow="Switchiify games studio"
      name="GEMINGAR"
      line="Our own engine. Our own worlds."
      video={videos.gemingar}
      statement="Games made from places and stories rarely put on screen."
      body="Gemingar builds its engine, its tools and its worlds in-house. Its first game is HIST. We will show more when it is ready."
      primary={{ label: 'Gemingar', href: '/gemingar' }}
      secondary={{ label: 'Work with the studio', href: '/services/game-dev' }}
      points={[
        { title: 'Our own engine', body: 'Renderer, editor and tools built by the same team that makes the games.' },
        { title: 'Worlds built in-house', body: 'Terrain, architecture and light, from first sketch to final frame.' },
        { title: 'Open to other studios', body: 'The same people and tools are available for your project.' },
      ]}
    />
  );
}
