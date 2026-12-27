/** Firebase only: points next/image at the ready-made sizes written by scripts/build-firebase.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const file = src.match(/^\/_next\/static\/media\/(.+)\.(jpe?g|png|avif|webp)$/i);
  return file ? `/img/${file[1]}-${width}.webp` : src;
}
