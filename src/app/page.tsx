import dynamic from 'next/dynamic';

import type { Metadata } from 'next';
import Loading from './loading';

const HomeClient = dynamic(
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return import('../components/pages/Home/homeClient');
  },
  {
    loading: () => <Loading />,
  }
);

export const metadata: Metadata = {
  title: 'My Blog',
  description: 'testing metadata description',
  openGraph: {
    title: 'My blog testing',
    description: 'testing open graph description',
    url: 'https://www.myblog.com',
    siteName: 'My Blog',
  },
};

const RootPage = () => {
  return (
    <>
      <HomeClient />
    </>
  );
};

export default RootPage;
