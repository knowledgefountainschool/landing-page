import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

const optimizeCloudinaryVideo = (url: string): string => {
  // Find the position after "upload/"
  const uploadIndex = url.indexOf('upload/');
  if (uploadIndex === -1) return url;

  const insertPosition = uploadIndex + 7; // "upload/".length = 7

  // Insert optimization parameters
  const optimizedUrl =
    url.slice(0, insertPosition) +
    'q_auto,f_auto,c_limit,w_1280/' +
    url.slice(insertPosition);

  return optimizedUrl;
};

const optimizeCloudinaryAudio = (url: string): string => {
  const uploadIndex = url.indexOf('upload/');
  if (uploadIndex === -1) return url;

  const insertPosition = uploadIndex + 7;

  const optimizedUrl =
    url.slice(0, insertPosition) +
    'q_auto,f_auto,fl_attachment/' +
    url.slice(insertPosition);

  return optimizedUrl;
};

// Each picture is asked for at a set width, so a phone never downloads the desktop size.
const cloudinaryImage = (url: string, width: number): string =>
  url.replace(
    /\/image\/upload\/(?=v\d)/,
    `/image/upload/f_auto,q_auto,c_limit,w_${width}/`
  );

const optimizeCloudinaryImage = (url: string): string =>
  cloudinaryImage(url, 1200);

const cloudinarySrcSet = (url: string): string | undefined =>
  url.includes('/image/upload/')
    ? [480, 800, 1200, 1800]
        .map((width) => `${cloudinaryImage(url, width)} ${width}w`)
        .join(', ')
    : undefined;

export {
  cn,
  optimizeCloudinaryVideo,
  optimizeCloudinaryAudio,
  optimizeCloudinaryImage,
  cloudinarySrcSet,
};
