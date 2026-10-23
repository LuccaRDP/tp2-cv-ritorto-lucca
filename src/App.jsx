import{Routes,Route} from 'react-router-dom'
import About from './pages/about'
import Contact from './pages/contact'
import Home from './pages/home'
import Project from './pages/projects'
import Skills from './pages/skills'
import Sidebar from './components/sidebar'

import './App.css'

function App() {
 

  return (
    <>
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/Projects" element={<Project/>}/>
      <Route path="/skills" element={<Skills/>}/>
    </Routes>

    <Sidebar/>
    
  
     
    </>
  )
}

export default App
