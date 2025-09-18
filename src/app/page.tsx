import Link from 'next/link'


export default function HomePage() {
return (
<section>
<h1 className="text-3xl font-bold mb-4">Welcome to Mera Next.js App</h1>
<p className="mb-6">Yeh simple starter template hai — Home, About aur Contact pages ke saath.</p>


<div className="space-x-3">
<Link href="/about" className="inline-block px-4 py-2 border rounded">Go to About</Link>
<Link href="/contact" className="inline-block px-4 py-2 border rounded">Go to Contact</Link>
</div>


<hr className="my-6" />


<section>
<h2 className="text-xl font-semibold mb-2">Features</h2>
<ul className="list-disc pl-6">
<li>Simple routing with app directory</li>
<li>Shared layout (header + footer)</li>
<li>TypeScript + React</li>
</ul>
</section>
</section>
)
}