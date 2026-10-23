import Skillcard from'../components/skillcards.jsx'
import Header from "../components/header.jsx"
function Skills(){

  const herramientas=[
    {id:3, nombre:"JavaScript",nivel:"Basico"},
    {id:1,nombre:"C#",nivel:"Intermedio"},
    {id:2,nombre:"Html-Css",nivel:"Intermedio"},
    {id:4,nombre:"Tailwind",nivel:"Basico"},
    {id:6,nombre:"React",nivel:"Basico"}
  ]
  return (
    <div>
      
      <Header titulo="mis habilidades" subtitulo="conoce mas sobre las habilidades que utilizo para desarrollar mis proyectos "/>
      {herramientas.map((herramienta)=><Skillcard key={herramienta.id} nombre={herramienta.nombre} nivel={herramienta.nivel}/>)}
    </div>
  )
}

export default Skills
