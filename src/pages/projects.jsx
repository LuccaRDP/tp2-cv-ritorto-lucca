
import Header from "../components/header.jsx"
import Projectcard from "../components/projectcards.jsx"
function Projects(){
  const proyectos = [
  {
    id: 1,
    titulo: 'Portfolio Personal (TP1)',
    nivel: 'Básico',
    info: 'Primera versión de mi portfolio, en una sola página, con mi presentación, habilidades y proyectos. Desarrollado con React, Vite, JavaScript, HTML y CSS, aplicando componentes, props y renderizado de listas.',
  },
  {
    id: 2,
    titulo: 'AgendaT',
    nivel: 'Básico-Intermedio',
    info: 'Gestor de contactos que funciona en la terminal, con menús para agregar, buscar, editar y eliminar contactos. Desarrollado en C# con .NET, aplicando programación orientada a objetos y control de versiones con Git y GitHub.',
  },
  {
    id: 3,
    titulo: 'JARVIS',
    nivel: 'Intermedio-Avanzado',
    info: 'Asistente personal controlado por voz que se activa con la frase "Hola Jarvis", con una interfaz futurista y un aro animado que cambia según su estado (esperando, escuchando, procesando y hablando). Desarrollado con React, Vite, JavaScript y CSS.',
    enlace: 'https://github.com/LuccaRDP/Jarvis'
  },
  {
    id: 4,
    titulo: 'Mi Mascota',
    nivel: 'Intermedio-Avanzado',
    info: 'Sistema para una veterinaria que permite hacer el seguimiento de las mascotas, con roles para dueños y veterinarios. Trabajo final integrador desarrollado en C# con Blazor, Entity Framework Core y SQLite, con una arquitectura organizada en capas.',
  },
  {
    id: 5,
    titulo: 'Sistema de Gestión para Gimnasio',
    nivel: 'Avanzado',
    info: 'Sistema en desarrollo para un gimnasio con dos sucursales: control de stock y ventas de suplementos, catálogo online con pedidos por WhatsApp y gestión de socios, cuotas y planes. Planificado con React, Vite y Tailwind en el frontend, y Express con MongoDB en el backend.',
  },
]
  return (
    <>
    <Header titulo="mis proyectos" subtitulo="conoce los proyectos que construi a lo largo de mi carrera "/>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {proyectos.map((p)=><Projectcard key={p.id}titulo={p.titulo} nivel={p.nivel} info={p.info} enlace={p.enlace}/>)}
  </div>
  
  
  </>
  )
}

export default Projects
