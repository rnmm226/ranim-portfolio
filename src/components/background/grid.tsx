"use client";

import { motion } from "framer-motion";


export default function GridBackground(){

return (

<div
className="
fixed
inset-0
-z-20
overflow-hidden
"
>


<div

className="
absolute
inset-0

bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]

bg-[size:50px_50px]

"
/>



<motion.div

animate={{
opacity:[0.2,0.5,0.2]
}}

transition={{
duration:5,
repeat:Infinity
}}

className="
absolute
inset-0
bg-gradient-to-b
from-transparent
via-blue-500/5
to-transparent
"

/>


</div>

)

}