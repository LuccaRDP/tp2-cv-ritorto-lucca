function Contacto({app,enlace}){

    return(
        <>

       
        <a className="mb-3 block rounded-xl border border-green-900 bg-neutral-800 px-5 py-4 font-semibold text-green-500 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:text-green-400" href={enlace}  target="_blank" rel="noreferrer">{app}</a>

        
        
        
        </>

    )
}
export default Contacto