// By Abhisheck Codes Help

import { useLocation } from "react-router-dom";
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Hosting from './pages/Hosting'
import Domain from './pages/Domain'
import About from './pages/About'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Navbar from './component/Navbar'
import Footer from './component/Footer'

 const App = () => {
  const location = useLocation();
  // isse jo jaha jo part nh dikhana hai iske liye
  const hideHeaderFooter = ['/auth'].includes(location.pathname)
  return (
    <div className='pt-32'>
    {!hideHeaderFooter && <Navbar /> }
    
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/hosting' element={<Hosting />} />
        <Route path='/domain' element={<Domain />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/auth' element={<Auth />} />
      </Routes>
      {!hideHeaderFooter && <Footer /> }
      
    </div>
  )
}

export default App;
