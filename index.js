import React from 'react';
import ReactDOM from 'react-dom/client';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import{ReactQueryDevtools} from "@tanstack/react-query-devtools"
import {Elements} from '@stripe/react-stripe-js'
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { AuthProvider } from './AuthContext/AuthContext';
import { loadStripe } from '@stripe/stripe-js';


const stripePromise= loadStripe("pk_test_51RX7KqCWB85rU5SsVZXcKKpOBHqx2Z3bnC671L9hT7MhCMl3DT8Gn8x3FullJJnwyHT2WW092Uq7AbQEyyrnwizP00Me2oZqlt")
const options={
  mode:"payment",
  currency:"usd",
  amount:1099,

}
const root = ReactDOM.createRoot(document.getElementById('root'));

// react query client
const queryClient= new QueryClient()

root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <Elements stripe={stripePromise} options={options}>
    <App />
    </Elements>
    </AuthProvider>
    <ReactQueryDevtools initialIsOpen={false}/>

    </QueryClientProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
