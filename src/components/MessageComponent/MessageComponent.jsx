import { use } from 'react';


export default function MessageComponent({ promise }) {
  const message = use(promise);
  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
}
