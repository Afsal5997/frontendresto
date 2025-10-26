
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Adminpage from './pages/Adminpage'
import User from './pages/User'
import Pagenotfount from './pages/Pagenotfount'
import Drinks from './pages/Drinks'
import Food from './pages/Food'
import Adlogin from './pages/Adlogin'
import Addtocart from './pages/Addtocart'

function App() {
  

  return (
    <>
     <Header/>
<Routes>
  <Route path='/' element={<Home/>} />
   
  <Route path='/admin' element={<Adminpage/>} />
  <Route path='/user' element={<User/>} />
  <Route path='/*' element={<Pagenotfount/>} />
   <Route path="/drinks" element={<Drinks />} />
      <Route path="/food" element={<Food />} />
      <Route path="/adminlogin" element={<Adlogin />} />
       <Route path="/cart" element={<Addtocart />} />
</Routes>

     <Footer/>
      
    </>
  )
}

export default App
