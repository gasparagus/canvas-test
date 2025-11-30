'use client';

import dynamic from 'next/dynamic';

const InfiniteCanvas = dynamic(() => import('@/components/InfiniteCanvas'), {
  ssr: false,
});

export default function Home() {
  return <InfiniteCanvas />;
}
