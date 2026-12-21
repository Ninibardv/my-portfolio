import { site } from '../../content/site';

/**
 * Per-page <title> and description. React 19 hoists these into <head>.
 * Pass `title` without the name; it's appended.
 */
export default function PageMeta({ title, description }: { title?: string; description?: string }) {
  return (
    <>
      <title>{title ? `${title} — ${site.name}` : `${site.name} — Product designer, frontend & iOS developer`}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}
