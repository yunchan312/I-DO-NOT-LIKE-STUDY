import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Foundations/Layout";
import Home from "./Domains/Home";
import Submit from "./Domains/Submit";
import Exam from "./Domains/Exam";
import Archive from "./Domains/Archive";
import WordLists from "./Domains/Archive/WordLists";
import Random from "./Domains/Exam/Random";
import ArchiveTest from "./Domains/Exam/ArchiveTest";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/submit",
          element: <Submit />,
        },
        {
          path: "/exam",
          element: <Exam />,
        },
        {
          path: "/exam/random",
          element: <Random />,
        },
        {
          path: "/exam/archive",
          element: <ArchiveTest />,
        },
        {
          path: "/archive",
          element: <Archive />,
        },
        {
          path: "/archive/:id/:name",
          element: <WordLists />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
