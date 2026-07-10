import path from 'path';
import Image from 'next/image';
import InfoBox from '@/src/components/infoBox';

// Rendered at build time (RSC), so sharp can read dimensions from disk and
// authors only pass src/alt.
async function CenteredImage({ src, alt }: { src: string; alt: string }) {
  const sharp = (await import('sharp')).default;
  const { width, height } = await sharp(
    path.join(process.cwd(), 'public', src)
  ).metadata();
  return (
    <div className="flex justify-center">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-2/3 min-w-[20rem] h-auto"
      />
    </div>
  );
}

// autoPlay/playsInline/loop/muted is the attribute set that keeps videos
// playing inline on iOS — don't change it without retesting there.
function Video({
  src,
  className = 'w-2/3 min-w-[18rem]',
  controls = false,
}: {
  src: string;
  className?: string;
  controls?: boolean;
}) {
  return (
    <div className="flex justify-center">
      {controls ? (
        <video controls className={className}>
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <video className={className} autoPlay playsInline loop muted>
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export const mdxComponents = { InfoBox, CenteredImage, Video };
