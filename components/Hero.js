export default function Hero() {
  return (
    <section className="relative h-[70vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/public/wire-edm-placeholder.mp4"
        autoPlay
        loop
        muted
        playsInline
        poster="/hero-poster.jpg"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Wire EDM Solutions
        </h1>
        <p className="max-w-xl mx-auto mb-8 text-lg md:text-2xl drop-shadow">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Wire EDM precision cutting for your most demanding applications.
        </p>
        <a
          href="#contact"
          className="inline-block bg-blue-600 px-8 py-3 rounded text-xl font-semibold hover:bg-blue-700 transition drop-shadow"
        >
          Get a Quote
        </a>
      </div>
    </section>
  )
}
