import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
} from "react-router";
import App from "./App";
import { Layout } from "./components/Layout";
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
        <Route index Component={Home} />
        <Route path="about" Component={About} />
        <Route path="contact" Component={Contact} />
      </Route>
    </Route>
  )
);
