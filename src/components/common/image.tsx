import { cloudinarySrcSet, optimizeCloudinaryImage } from '@/lib/utils';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

const Image: React.FC<ImageProps> = ({
  loading = 'lazy',
  decoding = 'async',
  src,
  sizes = '100vw',
  ...props
}) => {
  return (
    <img
      {...props}
      src={src && optimizeCloudinaryImage(src)}
      srcSet={src && cloudinarySrcSet(src)}
      sizes={sizes}
      loading={loading}
      decoding={decoding}
    />
  );
};

export { Image as default };
