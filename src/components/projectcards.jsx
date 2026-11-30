import {useState} from 'react'
function Projectcards({titulo,nivel,info,enlace,demo}){
   const[vermas,setVermas]=useState(false)

   function mostrar(){

    setVermas(!vermas )
   }

    return(

        <article className="flex flex-col gap-4 rounded-xl border border-green-900 bg-neutral-800 p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-green-500">
        <h3 className="text-xl font-semibold leading-snug text-white">Titulo:<b className="text-green-500">{titulo}</b></h3>
        <span className="inline-block w-fit rounded-full bg-green-950 px-3 py-1 text-xs text-green-200">
        <p>Nivel de desarrollo: <b className="text-white">{nivel}</b> </p>
        </span>
        {vermas && <p className="text-sm leading-relaxed text-neutral-300"><b className="text-green-500">Info:</b>{info}</p>}
        <div className="flex gap-4">
        {enlace && (<a className="w-fit text-sm font-semibold text-green-500 transition-colors hover:text-green-400" href={enlace} target="_blank" rel="noreferrer">Ver código</a>)}
        {demo && (<a className="w-fit text-sm font-semibold text-green-500 transition-colors hover:text-green-400" href={demo} target="_blank" rel="noreferrer">Ver demo</a>)}
        </div>
        <button onClick={mostrar} className="w-fit rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-500">{vermas ? 'ver menos ': 'ver mas'} </button>
        </article>
    )
}export default Projectcards