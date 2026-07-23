"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Rocket, GraduationCap } from "lucide-react";


const stats = [
{
number:"6+",
label:"Projects"
},
{
number:"2",
label:"Internships"
},
{
number:"15+",
label:"Technologies"
},
{
number:"2027",
label:"Graduation"
}
];


const interests = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building scalable web applications with modern technologies.",
  },

  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Creating AI-powered solutions using LLMs, RAG and Machine Learning.",
  },

  {
    icon: Rocket,
    title: "Product Building",
    description:
      "Transforming ideas into complete digital products.",
  },

  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Always improving my engineering skills.",
  },
];


export default function About(){


return (

<section
id="about"
className="
py-32
px-6
"
>


<div
className="
max-w-6xl
mx-auto
"
>


<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.6
}}

>


<h2
className="
text-4xl
md:text-5xl
font-bold
"
>
About Me
</h2>


<p>

I am Ranim Dridi, a Computer Science student at
ISI Kef, specializing in Software Engineering and
Information Systems.

My interests include Full Stack Development,
Artificial Intelligence, and Machine Learning.

I enjoy transforming ideas into complete digital
solutions, from designing user interfaces to
developing scalable backend systems and integrating
AI technologies.

Currently, I am focusing on building AI-powered
applications and improving my skills in Machine
Learning and software architecture.

</p>


</motion.div>



{/* Stats */}

<div
className="
grid
grid-cols-2
md:grid-cols-4
gap-5
mt-14
"
>

{
stats.map((item,index)=>(

<motion.div

key={item.label}

initial={{
opacity:0,
scale:.8
}}

whileInView={{
opacity:1,
scale:1
}}

transition={{
delay:index*.1
}}

className="
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-xl
p-6
text-center
"

>


<h3
className="
text-4xl
font-bold
text-white
"
>
{item.number}
</h3>


<p
className="
mt-2
text-gray-400
text-sm
"
>
{item.label}
</p>


</motion.div>


))
}


</div>





{/* Focus Cards */}

<div
className="
grid
md:grid-cols-2
gap-6
mt-16
"
>


{
interests.map((item,index)=>{


const Icon=item.icon;


return (

<motion.div

key={item.title}

whileHover={{
y:-5
}}

className="
p-6
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-xl
"

>


<Icon
size={35}
className="text-cyan-400"
/>


<h3
className="
mt-5
text-xl
font-semibold
"
>
{item.title}
</h3>


<p
className="
mt-3
text-gray-400
"
>
{item.description}
</p>


</motion.div>


)


})
}


</div>


</div>


</section>

)

}