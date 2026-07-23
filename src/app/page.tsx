import Navbar from "@/components/navbar/navbar";
import Aurora from "@/components/background/aurora";
import Hero from "@/components/hero/hero";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Experience from "@/components/sections/experience";
import Projects from "@/components/sections/projects";
import Contact from "@/components/sections/contact";
import Footer from "@/components/footer";
import GridBackground from "@/components/background/grid";
import Spotlight from "@/components/background/spotlight";
import SmoothScroll from "@/components/smooth-scroll";
export default function Home(){

return (

<main>

<GridBackground/>
<SmoothScroll/>
<Spotlight/>

<Aurora/>

<Navbar/>

<Hero/>

<About/>

<Skills/>

<Experience/>

<Projects/>

<Contact/>

<Footer/>


</main>

)

}