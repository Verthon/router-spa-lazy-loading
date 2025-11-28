import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const bootstrap = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const rootEl = document.getElementById('root');
  if (rootEl) {
    const root = ReactDOM.createRoot(rootEl);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
  }
};

bootstrap();
