import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './Layout/Roots.jsx';
import Home from './compenents/Home.jsx';
import Login from './compenents/Login.jsx';

const router = createBrowserRouter([
  {
    path: "/",
   Component:Roots,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:"/login",
        Component:Login
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
