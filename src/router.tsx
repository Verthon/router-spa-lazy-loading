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
import { PublicLayout } from "./components/PublicLayout";
import { PrivateRoute } from "./components/PrivateRoute";
import Forbidden from "./pages/Forbidden";
import NotFound from "./pages/NotFound";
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
          <PrivateRoute>
            <Layout>
              <Outlet />
            </Layout>
          </PrivateRoute>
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
          <PrivateRoute>
            <ProcessLayout>
              <Outlet />
            </ProcessLayout>
          </PrivateRoute>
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
      <Route
        element={
          <PublicLayout>
            <Outlet />
          </PublicLayout>
        }
      >
        <Route path="forbidden" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
  )
);
