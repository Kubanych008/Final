import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Profile from "./components/Singup/profile";
import Favorites from "./components/Favorites";
import Cart, { CartProvider } from "./components/Cart";
import AboutSection from "./components/about/About";
import Xranit from './components/xranit/Xranit'
import Blog from './components/Blog/Blog'
import Oplata from './components/oplata/Oplata'
import VelSetting from './components/VelSetting/VelSetting'
import UserSog from './components/UserSog/UserSog'
import Garant from './components/Garant/Garant'
import ContactFaqSection from "./components/contact/Contacts";
import Velosipedy from "./components/Velosipedy/velosipedy";
import OsnovEkipirovka from './components/Ekipirovka/OsnavnyiEkipirovka'
import Zakaz from './components/OformitZakaz/OformitZakaz'
import Aksesuar from './components/Aksesuar/Aksesuar'
import Zapchasti from './components/ProductList'
function App() {
  return (
     <CartProvider>
    <Routes>
      <Route path="/" element={<Header />} />
      <Route path="/profile" element={<Profile />} />
       <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/storage" element={<Xranit />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/delivery" element={<Oplata/>}/>
        <Route path="/workshop" element={<VelSetting/>} />
        <Route path="/terms" element={<UserSog/>} />
        <Route path="/warranty" element={<Garant/>} />
        <Route path="/contacts" element={<ContactFaqSection/>} />
        <Route path="/velosipedy" element={<Velosipedy/>} />
        <Route path="/ekipirovka" element={<OsnovEkipirovka/>} />
        <Route path="/tradein" element={<Zakaz/>} />
        <Route path="/zapchasti" element={<Aksesuar/>} />
        <Route path="/aksessuary" element={<Zapchasti/>} />
    </Routes>
    </CartProvider>
  );
}

export default App;
