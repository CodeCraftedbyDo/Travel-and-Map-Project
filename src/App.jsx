import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { CitiesProvider } from "./assets/contexts/CitiesContext";
import { AuthProvider } from "./assets/contexts/FakeAuthContext";
import ProtectedRoute from "./assets/pages/ProtectedRoute";

import CityList from "./assets//components/CityList";
import CountryList from "./assets//components/CountryList";
import City from "./assets//components/City";
import Form from "./assets//components/Form";
import SpinnerFullPage from "./assets//components/SpinnerFullPage";

const Homepage = lazy(() => import("./assets//pages/Homepage"));
const Product = lazy(() => import("./assets//pages/Product"));
const Pricing = lazy(() => import("./assets//pages/Pricing"));
const Login = lazy(() => import("./assets//pages/Login"));
const AppLayout = lazy(() => import("./assets//pages/AppLayout"));
const PageNotFound = lazy(() => import("./assets//pages/PageNotFound"));

function App() {
  return (
    <AuthProvider>
      <CitiesProvider>
        <BrowserRouter>
          <Suspense fallback={<SpinnerFullPage />}>
            <Routes>
              <Route index element={<Homepage />} />
              <Route path="product" element={<Product />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="login" element={<Login />} />
              <Route
                path="app"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate replace to="cities" />} />
                <Route path="cities" element={<CityList />} />
                <Route path="cities/:id" element={<City />} />
                <Route path="countries" element={<CountryList />} />
                <Route path="form" element={<Form />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CitiesProvider>
    </AuthProvider>
  );
}

export default App;
