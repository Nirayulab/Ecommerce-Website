import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "../Components/Navbar/Navbar";
import Home from "../Pages/Home/Home";
import Auth from "../Pages/Auth/Auth";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import Error from "../Pages/Error/Error";
import AuthCheck from "../AuthCheck/AuthCheck";
import Footer from "../Components/Footer/Footer";
import SmartPhone from "../Pages/ProductPages/SmartPhone";
import Clothing from "../Pages/ProductPages/Clothing";
import Forbidden from "../Pages/Error/ForbiddenPage";
import { CartProvider } from "../Context/CartContext";
import TopRated from "../Pages/TopRated";
import Error400 from "../Pages/Error/Error400";
import Error401 from "../Pages/Error/Error401";
import Error403 from "../Pages/Error/Error403";
import Error404 from "../Pages/Error/Error404";
import Error405 from "../Pages/Error/Error405";
import Error429 from "../Pages/Error/Error429";

function App() {
  return (
    <CartProvider>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"element={
            <AuthCheck>
              <Home />
            </AuthCheck>
          }/>
        <Route path="auth" element={<Auth />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
        </Route>
         <Route path="/productpages/smartphone" element={<SmartPhone />} />
         <Route path="/productpages/Clothing" element={<Clothing />} />
        <Route path="home-garden" element={<Error />} />
        <Route path="/sports" element={<Forbidden />} />
        <Route path="/top-rated" element={<TopRated />} />
        <Route path="/error400" element={<Error400 />} />
        <Route path="/error401" element={<Error401 />} />
        <Route path="/error403" element={<Error403 />} />
        <Route path="/error404" element={<Error404 />} />
        <Route path="/error405" element={<Error405 />} />
        <Route path="/error429" element={<Error429 />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;
