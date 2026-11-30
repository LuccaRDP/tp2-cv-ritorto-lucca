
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
  {
    id: 6,
    titulo: 'Tienda online con panel de ventas',
    nivel: 'Avanzado',
    info: 'E-commerce para un emprendimiento de zapatillas: catálogo con filtros, carrito, venta mayorista automática, promo 2x1 que se activa desde el panel, reserva de stock con cuenta regresiva, pedidos por WhatsApp y chatbot con IA. El panel del vendedor muestra ventas, ganancia, stock por talle y color y gestión de pedidos. Desarrollado con React, Vite, Tailwind, React Router y Zustand en el frontend, y Express con MySQL en el backend.',
    enlace: 'https://github.com/LuccaRDP/modelo-ventas-de-productos',
    demo: 'https://claude.ai/artifact/BvdfHZhiRqqBxdWtDLYUaQ'
  },
  {
    id: 7,
    titulo: 'Sistema de turnos para peluquerías',
    nivel: 'Avanzado',
    info: 'Sistema de turnos para peluquerías y barberías con dos interfaces: una página donde el cliente reserva solo (servicio, día y hora libres) y un panel para el dueño con calendario, recordatorios por WhatsApp o Instagram, servicios y precios, horarios, feriados, promociones y gráficos de ganancias. Desarrollado con React, Vite, Tailwind, React Router, Zustand y Recharts en el frontend, y Express con MySQL en el backend.',
    enlace: 'https://github.com/LuccaRDP/Agenda-turnos',
    demo: 'https://claude.ai/artifact/ALDQaBiqxwAAKi9tbLxheG'
  },
  {
    id: 8,
    titulo: 'Sistema de cronometraje de carreras',
    nivel: 'Avanzado',
    info: 'Sistema de inscripción y cronometraje para carreras de trail, calle y ciclismo, sin chips ni sensores: el organizador marca las llegadas dictando el número de corredor por micrófono o con el teclado, y una cámara graba la meta con el tiempo sobreimpreso como prueba. Tiene inscripción pública con número y código de pago, resultados en vivo con podio y filtros por categoría, y un panel para gestionar carreras, distancias, participantes y pagos. Desarrollado con React, Vite y Zustand en el frontend, y Express con MySQL en el backend.',
    enlace: 'https://github.com/LuccaRDP/control-de-competencias'
  },
]
  return (
    <>
    <Header titulo="mis proyectos" subtitulo="conoce los proyectos que construi a lo largo de mi carrera "/>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {proyectos.map((p)=><Projectcard key={p.id}titulo={p.titulo} nivel={p.nivel} info={p.info} enlace={p.enlace} demo={p.demo}/>)}
  </div>
  
  
  </>
  )
}

export default Projects
