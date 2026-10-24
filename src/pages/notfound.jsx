import {Link} from 'react-router-dom'

function Notfound(){
    return(
    <section className="rounded-xl border border-green-900 bg-neutral-800 p-8 shadow-lg shadow-black/20">
        <h1 className="text-3xl font-bold text-white first-letter:text-green-500 md:text-4xl">pagina no encontrada</h1>
        <Link className="mt-6 inline-block rounded-lg bg-green-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-green-500" to="/">volver al inicio</Link>
    </section>)
}export default Notfound