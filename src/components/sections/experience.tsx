"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";


const experiences = [

{
type:"work",
title:"AI Software Engineering Intern",
company:"SILKDEV",
date:"06/2026 - 07/2026",

description:
"Developed SilkBot, an AI-powered legal assistant. Implemented a Retrieval-Augmented Generation (RAG) pipeline, document processing, AI chatbot functionality and modern web interfaces.",

technologies:[
"Next.js",
"TypeScript",
"Python",
"PostgreSQL",
"Prisma",
"Docker",
"RAG"
]
},


{
type:"work",

title:"Software Engineering Intern",

company:"Tunisie Telecom - Menzel Bourguiba",

date:"07/2025 - 08/2025",

description:
"Discovered telecom systems, networks infrastructure and applied theoretical knowledge in a professional environment.",

technologies:[
"Networks",
"Cisco",
"Telecommunication"
]

},


{
type:"education",

title:"Licence Computer Science - Génie Logiciel et Systèmes d'Information",

company:"ISI Kef",

date:"2024 - Present",

description:
"Bachelor degree focused on software engineering, databases, web development, artificial intelligence and information systems.",

technologies:[
"Software Engineering",
"AI",
"Databases"
]

}

];


export default function Experience(){

return (

<section
id="experience"
className="
py-32
px-6
"
>

<div
className="
max-w-5xl
mx-auto
"
>


<motion.h2

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

className="
text-4xl
md:text-5xl
font-bold
"
>

Experience

</motion.h2>



<div
className="
relative
mt-14
border-l
border-white/10
ml-5
"
>


{
experiences.map((item,index)=>{


const Icon =
item.type==="work"
?
Briefcase
:
GraduationCap;


return (

<motion.div

key={item.title}

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
delay:index*0.15
}}

className="
relative
pl-10
pb-14
"
>


{/* timeline icon */}

<div
className="
absolute
-left-[22px]
top-0
p-3
rounded-full
bg-blue-600
border
border-background
"
>

<Icon size={20}/>

</div>



<div
className="
rounded-3xl
border
border-white/10
bg-white/5
backdrop-blur-xl
p-7
"
>


<div
className="
flex
flex-col
md:flex-row
md:justify-between
gap-2
"
>

<h3
className="
text-xl
font-semibold
"
>
{item.title}
</h3>


<span
className="
text-cyan-400
"
>
{item.date}
</span>


</div>



<p
className="
mt-2
text-blue-400
"
>
{item.company}
</p>



<p
className="
mt-5
text-gray-400
leading-relaxed
"
>
{item.description}
</p>



<div
className="
flex
flex-wrap
gap-3
mt-6
"
>

{
item.technologies.map((tech)=>(

<span
key={tech}
className="
px-3
py-1
rounded-full
text-sm
bg-white/5
border
border-white/10
"
>
{tech}
</span>

))
}


</div>



</div>



</motion.div>


)

})
}



</div>


</div>


</section>

)

}