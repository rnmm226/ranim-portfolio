"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Hero(){

return (

<section
className="
min-h-screen
flex
items-center
justify-center
px-6
"
>

<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

className="text-center"

>
<div className="
  relative
  w-48
  h-48
  mx-auto
  mb-8
  overflow-hidden
  rounded-full
  border
  border-cyan-400/30
">

  <Image
    src="/profile.jpg"
    alt="Ranim Dridi"
    fill
    priority
    className="
      object-cover
    "
  />

</div>

<p
className="
text-blue-400
mb-5
text-lg
"
>
👋 Hello, I'm
</p>



<h1
className="
text-5xl
md:text-7xl
font-bold
tracking-tight
"
>

Ranim Dridi

</h1>



<h2
className="
mt-6
text-xl
md:text-3xl
text-gray-400
"
>

Software Engineering Student

<br/>

<span className="text-white">
Full Stack Developer
</span>

{" "}
+

{" "}

<span className="text-cyan-400">
AI Enthusiast
</span>

</h2>



<p
className="
mt-8
max-w-2xl
mx-auto
text-gray-400
leading-relaxed
"
>

Software Engineering student specializing in
Génie Logiciel et Systèmes d'Information.

Passionate about Full Stack Development,
Artificial Intelligence, and building intelligent
applications that solve real-world problems.

</p>



<div
className="
mt-10
flex
flex-wrap
justify-center
gap-4
"
>


<motion.a
whileHover={{
scale:1.05
}}
href="#projects"
className="
px-7
py-3
rounded-full
bg-blue-600
hover:bg-blue-500
transition
"
>
View Projects
</motion.a>



<motion.a
whileHover={{
scale:1.05
}}
className="
px-7
py-3
rounded-full
border
border-white/20
hover:bg-white/10
transition
"
href="/Dridi_Ranim_CV.pdf"
>
d CV
</motion.a>


</div>




<div
className="
mt-8
flex
justify-center
gap-5
text-gray-400
"
>

<a
href="https://github.com/rnmm226"
target="_blank"
>
<FaGithub size={25}/>
</a>

<a
href="https://www.linkedin.com/in/dridi-ranim-203b28332/"
target="_blank"
>
<FaLinkedin size={25}/>
</a>


</div>




<div
className="
mt-10
flex
justify-center
gap-3
flex-wrap
"
>

{
[
"Next.js",
"React",
"TypeScript",
"Python",
"AI",
"Machine Learning",
"PostgreSQL"
].map(skill=>(

<span
key={skill}
className="
px-4
py-1
rounded-full
text-sm
bg-white/5
border
border-white/10
text-gray-300
"
>
{skill}
</span>

))
}


</div>


</motion.div>


</section>

)

}