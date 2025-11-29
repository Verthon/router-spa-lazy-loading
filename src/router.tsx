import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
} from "react-router";
import App from "./App";
import { Layout } from "./components/Layout";
import { ProcessLayout } from "./components/ProcessLayout";
import "./index.css";

const Home = lazy(
  () => import(/* webpackChunkName: "page-home" */ "./pages/Home")
);
const About = lazy(
  () => import(/* webpackChunkName: "page-about" */ "./pages/About")
);
const Contact = lazy(
  () => import(/* webpackChunkName: "page-contact" */ "./pages/Contact")
);
const Process = lazy(
  () => import(/* webpackChunkName: "page-process" */ "./pages/Process")
);

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" Component={App}>
      <Route
        element={
          <Layout>
            <Outlet />
          </Layout>
        }
      >
        <Route
          index
          element={
            <Suspense key='home' fallback={<div>Loading page...</div>}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="about"
          element={
            <Suspense key="about" fallback={<div>Loading page...</div>}>
              <About />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense key="contact" fallback={<div>Loading page...</div>}>
              <Contact />
            </Suspense>
          }
        />
      </Route>
      <Route
        element={
          <ProcessLayout>
            <Outlet />
          </ProcessLayout>
        }
      >
        <Route
          path="process"
          element={
            <Suspense key="process" fallback={<div>Loading page...</div>}>
              <Process />
            </Suspense>
          }
        />
      </Route>
    </Route>
  )
);
