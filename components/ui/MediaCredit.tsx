import { licenseUrls, type MediaAsset } from '@/lib/media';

/** Caption + attribution line for an image. Renders nothing for our own artwork. */
export function MediaCaption({ asset, className = '' }: { asset: MediaAsset; className?: string }) {
  if (!asset.caption && !asset.credit) return null;
  return (
    <p className={`text-xs text-zinc-500 leading-relaxed ${className}`}>
      {asset.caption}
      {asset.credit && (
        <>
          {asset.caption && <span className="mx-2 text-zinc-700">/</span>}
          Photo{' '}
          <a href={asset.credit.source} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
            {asset.credit.author}
          </a>
          ,{' '}
          <a
            href={licenseUrls[asset.credit.license]}
            target="_blank"
            rel="noopener noreferrer license"
            className="hover:text-white underline-offset-2 hover:underline"
          >
            {asset.credit.license}
          </a>
          , resized
        </>
      )}
    </p>
  );
}
