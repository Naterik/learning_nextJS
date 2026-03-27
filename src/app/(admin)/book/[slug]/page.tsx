'use client';
import { use } from 'react';

interface BookDetailProps {
  params: Promise<{ slug: string }>;
}

const BookDetailInfo = ({ params }: BookDetailProps) => {
  const { slug } = use(params);
  console.log('slug :>> ', slug);
  return <div>BookDetailInfo {slug}</div>;
};

export default BookDetailInfo;
