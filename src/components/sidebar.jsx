import { NavLink } from "react-router-dom";

export default function sidebar() {
  return (
    <>
      {" "}
      <aside className="order-1 w-full bg-green-950 p-6 md:sticky md:top-0 md:order-1 md:h-screen md:w-[30%] md:overflow-y-auto md:p-8">
        <h1 className="mb-10 text-3xl font-bold tracking-tight text-white md:text-4xl"><span className="text-green-500">menu</span></h1>
        <nav className="flex flex-col gap-2">
          <NavLink to="/about"   className={({ isActive }) =>
        isActive
          ? 'rounded-lg bg-green-600 px-4 py-2 text-white transition-colors duration-200'
          : 'rounded-lg px-4 py-2 text-neutral-200 transition-colors duration-200 hover:bg-green-900'
      }> sobre mi</NavLink>
          <NavLink to="/projects"  className={({ isActive }) =>
        isActive
          ? 'rounded-lg bg-green-600 px-4 py-2 text-white transition-colors duration-200'
          : 'rounded-lg px-4 py-2 text-neutral-200 transition-colors duration-200 hover:bg-green-900'
      }>mis proyectos</NavLink>
          <NavLink to="/"  className={({ isActive }) =>
        isActive
          ? 'rounded-lg bg-green-600 px-4 py-2 text-white transition-colors duration-200'
          : 'rounded-lg px-4 py-2 text-neutral-200 transition-colors duration-200 hover:bg-green-900'
      }>inicio </NavLink>
          <NavLink to="/contacts"   className={({ isActive }) =>
        isActive
          ? 'rounded-lg bg-green-600 px-4 py-2 text-white transition-colors duration-200'
          : 'rounded-lg px-4 py-2 text-neutral-200 transition-colors duration-200 hover:bg-green-900'
      }> contactos</NavLink>
         
        </nav>
      </aside>
    </>
  );
}
