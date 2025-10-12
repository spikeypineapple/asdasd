export default function Contact() {
  return (
    <section className="py-16 bg-white" id="contact">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Contact Us</h2>
        <form className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input type="text" className="w-full border p-3 rounded" placeholder="Your name" required />
          </div>
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input type="email" className="w-full border p-3 rounded" placeholder="you@email.com" required />
          </div>
          <div>
            <label className="block mb-2 font-medium">Message</label>
            <textarea className="w-full border p-3 rounded" rows="4" placeholder="How can we help?" required />
          </div>
          {/* Instructions for connecting to Formspree/Getform */}
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 transition">
            Send Message
          </button>
          <p className="text-sm text-gray-500 mt-2">
            To make this form work, connect to Formspree or Getform (see Readme).
          </p>
        </form>
      </div>
    </section>
  )
}