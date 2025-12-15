import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
 import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Rootlayout from './Components/Rootlayout.jsx';
import Product from './Pagas/Product.jsx';
import Checkout from './Pagas/Checkout.jsx';
import Contact from './Pagas/Contact.jsx';
import Loginpage from './Pagas/Loginpage.jsx';
import CheckoutContext from './Context/CheckoutContext.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Rootlayout,
    children: [
      { index: true, Component: App },
      { path:"/product", Component: Product},
       { path:"/checkout", Component: Checkout},
        { path:"/contact", Component: Contact },
    ],
  },
  {
    path: "/login",
    Component: Loginpage,
  },
]);
createRoot(document.getElementById('root')).render(
  <CheckoutContext>
    <RouterProvider router={router} />,
  </CheckoutContext>,
)
