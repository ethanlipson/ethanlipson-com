import path from 'path';
import Image from 'next/image';
import InfoBox from '@/src/components/infoBox';

// Rendered at build time (RSC), so sharp can read dimensions from disk and
// authors only pass src/alt.
async function CenteredImage({
  src,
  alt,
  className = 'w-2/3 min-w-[20rem]',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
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
        className={`${className} h-auto`}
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

// Markdown lists arrive as bare <ul>/<ol>; these defaults replicate the list
// styling the hand-written articles used. The footnote section's stronger
// [&_.footnotes_ol] selectors in the article page override them where needed.
function Ul(props: React.ComponentProps<'ul'>) {
  return <ul className="list-disc flex flex-col gap-2 ml-8" {...props} />;
}

function Ol(props: React.ComponentProps<'ol'>) {
  return <ol className="list-decimal flex flex-col gap-2 ml-8" {...props} />;
}

// Matches the bordered definition callouts the hand-written articles built
// with <p className="mx-12 py-2 pl-4 border-l-2">.
function Blockquote(props: React.ComponentProps<'blockquote'>) {
  return <blockquote className="mx-12 py-2 pl-4 border-l-2" {...props} />;
}

function Red({ children }: { children: React.ReactNode }) {
  return <span className="text-red-500">{children}</span>;
}

function Blue({ children }: { children: React.ReactNode }) {
  return <span className="text-blue-500">{children}</span>;
}

export const mdxComponents = {
  InfoBox,
  CenteredImage,
  Video,
  Red,
  Blue,
  ul: Ul,
  ol: Ol,
  blockquote: Blockquote,
};
