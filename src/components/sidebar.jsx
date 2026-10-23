import { NavLink } from "react-router-dom";

export default function sidebar() {
  return (
    <>
      {" "}
      <aside>
        <h1>Lucca Ritorto</h1>
        <h1>menu</h1>
        <nav>
          <NavLink to="/projects" className={({isActive}) => (isActive ? "seleccionado" : '')}> mis proyectos</NavLink>
          <NavLink to="/" className={({isActive}) => (isActive ? "seleccionado" : '')}>inicio</NavLink>
          <NavLink to="/about" className={({isActive}) => (isActive ? "seleccionado" : '')}>sobre mi </NavLink>
          <NavLink to="/contact" className={({isActive}) => (isActive ? "seleccionado" : '')}> contactos</NavLink>
          <NavLink to="/skills" className={({isActive}) => (isActive ? "seleccionado": '')}> habilidades</NavLink>
        </nav>
      </aside>
    </>
  );
}
