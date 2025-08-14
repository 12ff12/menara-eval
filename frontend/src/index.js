import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

let scrollTimeout;
const handleScroll = () => {
  clearTimeout(scrollTimeout);
  document.body.classList.remove('static');
  document.getElementById('root').classList.remove('static');
  scrollTimeout = setTimeout(() => {
    document.body.classList.add('static');
    document.getElementById('root').classList.add('static');
  }, 1000);
};

document.getElementById('root').addEventListener('scroll', handleScroll);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
