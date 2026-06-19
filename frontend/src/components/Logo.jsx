import Logo1 from "../assets/Logo.svg"


const Logo = () => {
  return (
   <>
   <div className="gap-2 flex">
     <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-teal-400 flex items-center justify-center shrink-0 ">
              <img src={Logo1}></img>
            </div>
    <div className='text-3xl text-black font-bold'>Skill Growth</div>
   </div>
   </>
  )
}

export default Logo