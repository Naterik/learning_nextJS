import { cache } from 'react';

export const getUser = cache(async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
  return res.json();
});
