import image from '@/src/assets/download.jpg';
import Image from 'next/image';

export default function Loading() {
  return <Image src={image} width={200} height={200} alt="Loading..." priority />;
}
