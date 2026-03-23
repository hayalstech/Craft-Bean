import Image, { ImageProps } from 'next/image';

interface OptimizedImageProps extends ImageProps {
  isPriority?: boolean;
}

export const OptimizedImage = ({ src, alt, isPriority = false, ...props }: OptimizedImageProps) => (
  <Image
    src={src}
    alt={alt}
    priority={isPriority}
    loading={isPriority ? 'eager' : 'lazy'}
    placeholder="blur"
    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F9PQAI8AKp76n27QAAAABJRU5ErkJggg=="
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    className={`object-cover ${props.className || ''}`}
    {...props}
  />
);