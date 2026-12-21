Put original photos here (JPG/PNG), in any sub-folders, then run:

    npm run images

They come out as AVIF + WebP in public/images/ with the same paths.
Refer to them in src/content/*.ts without an extension, e.g.

    cover: '/images/projects/design-01/cover',
