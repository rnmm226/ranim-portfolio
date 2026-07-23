import Link from "next/link";


export default function NotFound(){


return (

<div
className="
min-h-screen
flex
flex-col
items-center
justify-center
"
>

<h1
className="
text-8xl
font-bold
"
>
404
</h1>


<p
className="
mt-5
text-gray-400
"
>
Page not found
</p>


<Link

href="/"

className="
mt-8
px-6
py-3
rounded-full
bg-blue-600
"

>

Back Home

</Link>


</div>

)

}
