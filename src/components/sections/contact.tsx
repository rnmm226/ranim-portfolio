"use client";

import { motion } from "framer-motion";
import { Mail} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


export default function Contact(){


return (

<section
id="contact"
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

className="
rounded-3xl
border
border-white/10
bg-white/5
backdrop-blur-xl
p-10
md:p-16
text-center
"

>


<h2

className="
text-4xl
md:text-5xl
font-bold
"

>

Let's Build Something Together 🚀

</h2>




<p

className="
mt-6
text-gray-400
max-w-2xl
mx-auto
leading-relaxed
"

>

I'm always interested in new opportunities,
interesting projects, and collaborations
in software engineering and artificial intelligence.

</p>





<div

className="
mt-10
flex
flex-wrap
justify-center
gap-5
"

>




<a
href="mailto:rnmdridi9@gmail.com"

className="
flex
items-center
gap-3

px-6
py-3

rounded-full

bg-blue-600

hover:bg-blue-500

transition
"

>

<Mail size={20}/>

Email Me


</a>





<a

href="https://github.com"

target="_blank"

className="
flex
items-center
gap-3

px-6
py-3

rounded-full

border
border-white/20

hover:bg-white/10

transition
"

>

<FaGithub size={20}/>

GitHub


</a>





<a

href="https://linkedin.com"

target="_blank"

className="
flex
items-center
gap-3

px-6
py-3

rounded-full

border
border-white/20

hover:bg-white/10

transition
"

>


<FaLinkedin size={20}/>

LinkedIn


</a>




</div>


</motion.div>


</div>


</section>


)

}