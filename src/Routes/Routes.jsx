import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../components/Pages/Root/Root';
import ErrorPage from '../components/Pages/ErrorPage/ErrorPage';
import Home from '../components/Pages/Home/Home';
import About from '../components/Pages/About/About';
import BookDetails from '../components/Pages/BookDetails/BookDetails';
import ReadList from '../components/Pages/ReadList/ReadList';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <div className="flex justify-center items-center min-h-screen"><span className="loading loading-spinner loading-lg"></span></div>,
    children:[
      {
        index: true,
        loader: async () => {
          const res = await fetch('booksData.json');
          return res.json();
        },
        path: "/",
        Component: Home
      },
      {
        path: '/about',
          loader: async () => {
          const res = await fetch('booksData.json');
          return res.json();
        },
        Component: About
      },

      {
        path: 'readList',
        loader: async () => {
          const res = await fetch('booksData.json');
          return res.json();
        },
        Component: ReadList
      },
      {
        path: '/bookDetails/:id',
        loader: async () => {
          const res = await fetch('booksData.json');
          return res.json();
        },
        Component: BookDetails
      }
    ]
  },
]);

export default router;
