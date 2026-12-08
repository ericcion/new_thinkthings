import type { ImageMetadata } from 'astro';

const mods = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.{jpg,png}', {
  eager: true,
});

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(mods)) {
  const name = path.split('/').pop()!.replace(/\.(jpg|png)$/, '');
  byName.set(name, mod.default);
}

export function img(file: string): ImageMetadata {
  const found = byName.get(file);
  if (!found) throw new Error(`Missing image: ${file}`);
  return found;
}
