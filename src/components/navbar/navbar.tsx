"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


const links = [
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];


export default function Navbar(){


const [open,setOpen]=useState(false);


return (

<motion.nav

initial={{
y:-40,
opacity:0
}}

animate={{
y:0,
opacity:1
}}

className="
fixed
top-5
left-1/2
-translate-x-1/2
z-50

w-[90%]
max-w-5xl

rounded-full

border
border-white/10

bg-black/40

backdrop-blur-xl

px-6
py-4
"

>


<div
className="
flex
items-center
justify-between
"
>


<div
className="
font-bold
text-xl
"
>
RD
</div>




{/* Desktop */}

<div
className="
hidden
md:flex
gap-6
text-sm
text-gray-300
"
>


{
links.map(link=>(

<a

key={link}

href={`#${link.toLowerCase()}`}

className="
hover:text-white
transition
"

>

{link}

</a>

))

}


</div>





<div
className="
hidden
md:flex
gap-4
"
>

<FaGithub size={20}/>

<FaLinkedin size={20}/>


</div>





{/* Mobile button */}

<button

onClick={()=>setOpen(!open)}

className="
md:hidden
"

>

{
open ?

<X/>

:

<Menu/>

}


</button>



</div>






{/* Mobile menu */}

{
open && (

<motion.div

initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

className="
md:hidden
mt-5
flex
flex-col
gap-5
"

>


{
links.map(link=>(

<a

key={link}

href={`#${link.toLowerCase()}`}

onClick={()=>setOpen(false)}

className="
text-gray-300
hover:text-white
"

>

{link}

</a>

))

}


</motion.div>

)

}



</motion.nav>

)

}