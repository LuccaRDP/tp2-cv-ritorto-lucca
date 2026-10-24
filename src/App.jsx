import{Routes,Route} from 'react-router-dom'
import About from './pages/about'
import Contact from './pages/contact'
import Home from './pages/home'
import Project from './pages/projects'
import Skills from './pages/skills'
import Sidebar from './components/sidebar'
import Notfound from './pages/notfound'
import './App.css'

function App() {
 

  return (
    <div className="flex min-h-screen flex-col bg-neutral-900 text-white md:flex-row">
   
   <main className="order-2 w-full p-5 md:order-2 md:w-[70%] md:p-10">
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contacts" element={<Contact/>}/>
      <Route path="/Projects" element={<Project/>}/>
      <Route path="/skills" element={<Skills/>}/>
      <Route path="*" element={<Notfound/>}/>
    </Routes>
</main>
    <Sidebar/>
    
  
     
    
    </div>
  )
}

export default App;
