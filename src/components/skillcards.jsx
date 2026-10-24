function skillcards({nombre,nivel}){

    return(
        <article className="rounded-xl border border-green-900 bg-neutral-800 p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-green-500">
            <h1 className="text-lg font-semibold text-white"><b className="text-green-500">Nombre:</b>{nombre}</h1>
            <p className="mt-3 text-sm text-neutral-400"><b className="font-medium text-neutral-300">Nivel:</b>{nivel}</p>
        </article>
    )
}export default skillcards