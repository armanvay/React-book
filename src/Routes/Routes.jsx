import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import HomePage from "../Pages/HomePage/HomePage";
import Books from "../Pages/Books/Books";
import Page from "../PageNotFound/Page";
import BookDetails from "../Components/BookDetails/BookDetails";
import Grap from "../Components/Grap/Grap";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, element: <HomePage></HomePage> },
      { path: "/books", element: <Books></Books> },
      { path: "/bookDetails/:id", loader:()=>fetch('/booksData.json')  , Component: BookDetails },
      {path:"/page-to-red",loader :()=>fetch("/booksData.json"),Component:Grap}
    ],
  },

  {
    path: "*",
    Component: Page,
  },

  
]);
