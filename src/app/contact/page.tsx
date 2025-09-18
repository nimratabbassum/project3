'use client'


import { useState } from 'react'


export default function ContactPage() {
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [message, setMessage] = useState('')
const [submitted, setSubmitted] = useState(false)


function handleSubmit(e: React.FormEvent) {
e.preventDefault()
// Yahan aap API call ya form handling dal saktay hain
console.log({ name, email, message })
setSubmitted(true)
}


return (
<section>
<h1 className="text-2xl font-bold mb-3">Contact</h1>


{submitted ? (
<div className="p-4 bg-green-50 border-green-200 rounded">Shukriya! Hum jald rabta karain gey.</div>
) : (
<form onSubmit={handleSubmit} className="space-y-3 max-w-md">
<div>
<label className="block text-sm">Name</label>
<input
value={name}
onChange={(e) => setName(e.target.value)}
required
className="w-full border rounded px-3 py-2 mt-1"
/>
</div>


<div>
<label className="block text-sm">Email</label>
<input
type="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
className="w-full border rounded px-3 py-2 mt-1"
/>
</div>


<div>
<label className="block text-sm">Message</label>
<textarea
value={message}
onChange={(e) => setMessage(e.target.value)}
required
className="w-full border rounded px-3 py-2 mt-1"
rows={5}
></textarea>
</div>


<button className="px-4 py-2 border rounded">Send Message</button>
</form>
)}
</section>
)
}