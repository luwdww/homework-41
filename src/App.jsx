import { Suspense } from 'react';
import MessageComponent from './components/MessageComponent/MessageComponent';

function fetchMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Привіт з App.jsx');
    }, 2000);
  });
}

function App() {
  const messagePromise = fetchMessage();

  return (
    <Suspense fallback={<p>Завантаження...</p>}>
      <MessageComponent promise={messagePromise} />
    </Suspense>
  );
}

export default App;
