import { projectDetails } from "@/data/project-details";


export default function ProjectPage(){

const project =
projectDetails.silkbot;


return (

<main className="
min-h-screen
px-6
py-32
">


<div className="
max-w-5xl
mx-auto
">


<h1 className="
text-5xl
md:text-7xl
font-bold
">

{project.title}

</h1>



<p className="
mt-5
text-xl
text-cyan-400
">

{project.subtitle}

</p>




<section className="mt-16">


<h2 className="
text-3xl
font-bold
">
Overview
</h2>


<p className="
mt-5
text-gray-400
leading-relaxed
">

{project.description}

</p>


</section>





<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
The Problem
</h2>


<p className="
mt-5
text-gray-400
">

{project.problem}

</p>


</section>






<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
The Solution
</h2>


<p className="
mt-5
text-gray-400
">

{project.solution}

</p>


</section>






<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
Architecture
</h2>


<div className="
mt-8
space-y-4
">


{
project.architecture.map(
(step,index)=>(


<div
key={step}
className="
p-5
rounded-2xl
border
border-white/10
bg-white/5
"
>

<span className="
text-cyan-400
mr-3
">
0{index+1}
</span>


{step}


</div>


))
}



</div>


</section>







<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
Technologies
</h2>


<div className="
flex
flex-wrap
gap-3
mt-8
">

{
project.technologies.map(
tech=>(

<span
key={tech}
className="
px-4
py-2
rounded-full
border
border-white/10
bg-white/5
"
>
{tech}
</span>

))
}


</div>


</section>






<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
Challenges
</h2>


<ul className="
mt-6
space-y-3
text-gray-400
">

{
project.challenges.map(
challenge=>(

<li key={challenge}>
• {challenge}
</li>

))
}

</ul>


</section>






<section className="mt-20">


<h2 className="
text-3xl
font-bold
">
Results
</h2>


<p className="
mt-5
text-gray-400
">

{project.results}

</p>


</section>



</div>


</main>

)

}