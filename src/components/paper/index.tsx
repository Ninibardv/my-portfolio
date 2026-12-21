import { Fragment } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import styles from './paper.module.css';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/**
 * Responsive image. A path without an extension ('/images/projects/x/cover')
 * is served as AVIF with a WebP fallback — the pair `npm run images` makes.
 * A path with an extension is used as is.
 */
export function Picture({
  src,
  alt,
  width,
  height,
  className,
  style,
  eager,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold images load immediately; everything else is lazy. */
  eager?: boolean;
}) {
  const img = (
    <img
      src={/\.[a-z0-9]+$/i.test(src) ? src : `${src}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={style}
    />
  );
  if (/\.[a-z0-9]+$/i.test(src)) return img;
  return (
    <picture>
      <source srcSet={`${src}.avif`} type="image/avif" />
      {img}
    </picture>
  );
}

/** Diagonal-striped stand-in until a real photo exists. */
export function Placeholder({
  width,
  height,
  label,
  className,
}: {
  width?: number | string;
  height?: number | string;
  label?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx(styles.placeholder, className)} style={{ width, height }} aria-hidden={!label}>
      {label}
    </div>
  );
}

/** Pink washi-tape strip. Position it with `style` / `className`, or use `top` for the centred top strip. */
export function Tape({
  top,
  rotate = -3,
  className,
  style,
}: {
  top?: boolean;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(styles.tape, top && styles.tapeTop, className)}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    />
  );
}

/** Polaroid print: photo (or placeholder) plus a handwritten caption. */
export function Polaroid({
  caption,
  rotate = 0,
  width = 150,
  height = 112,
  src,
  alt = '',
  className,
  style,
}: {
  caption?: ReactNode;
  rotate?: number;
  width?: number;
  height?: number;
  src?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <figure
      className={cx(styles.polaroid, className)}
      style={{ margin: 0, transform: `rotate(${rotate}deg)`, ...style }}
    >
      {src ? (
        <Picture src={src} alt={alt} width={width} height={height} style={{ width, height, objectFit: 'cover' }} />
      ) : (
        <Placeholder width={width} height={height} />
      )}
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : <div style={{ height: 9 }} />}
    </figure>
  );
}

/** Small mono label held on by a strip of pink tape. */
export function PaperLabel({
  children,
  rotate = -3,
  className,
  style,
}: {
  children: ReactNode;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx(styles.label, className)} style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      <Tape top />
      {children}
    </div>
  );
}

export function Pushpin({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={cx(styles.pushpin, className)} style={style} />;
}

const STAR = 'M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z';

/** Four-point star sticker. */
export function StarSticker({
  size = 54,
  color = 'var(--ink)',
  className,
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      style={{ fill: color, ...style }}
    >
      <path d={STAR} />
    </svg>
  );
}

/**
 * Text with every ✶ drawn as the site's four-point star (an inline SVG sized
 * to the font), so it matches the stickers instead of the font's glyph.
 */
export function Starred({ text }: { text: string }) {
  const parts = text.split('✶');
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.inlineStar}>
          <path d={STAR} />
        </svg>
      )}
    </Fragment>
  ));
}

export function Barcode({ height = 34, className }: { height?: number; className?: string }) {
  return <div aria-hidden="true" className={cx(styles.barcode, className)} style={{ height }} />;
}
