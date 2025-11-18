import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Get the root element
const rootElement = document.getElementById('root');

if (rootElement) {
  // Create React root
  const root = ReactDOM.createRoot(rootElement);
  
  // Render the App component
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  
  // Hide the loading fallback
  const loadingFallback = document.getElementById('loading-fallback');
  if (loadingFallback) {
    loadingFallback.style.display = 'none';
  }
} else {
  console.error('Failed to find the root element');
}

// Optional: Performance monitoring
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

// If you have reportWebVitals, you can import and use it here
// import reportWebVitals from './reportWebVitals';
// reportWebVitals();
