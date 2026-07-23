"use client";

import {motion} from "framer-motion";


export default function Loading(){


return (

<div

className="
fixed
inset-0
z-[100]
flex
items-center
justify-center
bg-black
"

>


<motion.div

animate={{
rotate:360
}}

transition={{
duration:1,
repeat:Infinity,
ease:"linear"
}}

className="
h-12
w-12
rounded-full
border-4
border-blue-500
border-t-transparent
"

/>


</div>

)

}