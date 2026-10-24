
function Header({titulo,subtitulo}){
   
    return(
          <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-white first-letter:text-green-500 md:text-4xl after:mt-5 after:block after:h-1 after:w-16 after:rounded-full after:bg-green-500 after:content-['']">{titulo}</h1>
          
        <h2 className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">{subtitulo}</h2>
        </header>
    )


}export default Header

 