import { ProductSection } from './ProductSection';

export function NeuroAISection() {
  return (
    <ProductSection
      eyebrow="Switchiify intelligence"
      name="Neuro AI"
      line="An assistant that learns how you work."
      image="/designing_images_support/8bf4e5a95ca1f8f7420629a049ac50a82730cdd9.png"
      statement="The longer you use it, the less you have to explain."
      body="Neuro learns from the person using it: how you write, what you come back to, and what you need next."
      primary={{ label: 'Neuro AI', href: '/neuroai' }}
      secondary={{ label: 'Get early access', href: '/signup' }}
      points={[
        { title: 'Adapts to you', body: 'Answers shaped to how you write and decide, not to an average user.' },
        { title: 'Brings context forward', body: 'The notes, files and earlier answers you need, before you look for them.' },
        { title: 'Remembers between sessions', body: 'No starting over every time you open it.' },
      ]}
    />
  );
}
