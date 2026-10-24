import Header from "../components/header.jsx"
import Contactitem from '../components/contactitem.jsx'
function Contacts(){

  const Red=[
    {id:1,app:"Linkedin",enlace:"https://www.linkedin.com/in/lucca-ritorto-b18b663b5/"},
    {id:2,app:"instagram",enlace:"https://www.instagram.com/lr_websystems/"},
    {id:3,app:"github",enlace:"https://github.com/LuccaRDP"}
    
  ]


  return (
    <>
    <Header titulo="mi contacto" subtitulo="podes contactarte por usando estos medios "/>
    {Red.map((R)=><Contactitem key={R.id} app={R.app} enlace={R.enlace}/>)}
    </>
  )
}

export default Contacts
