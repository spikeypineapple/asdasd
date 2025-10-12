export default function Services() {
  return (
    <section className="py-16 bg-white text-gray-800" id="services">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">Wire EDM Cutting</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. High precision cutting for complex geometries.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">Prototyping</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rapid prototyping for new product development.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">Production Runs</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volume manufacturing with tight tolerances.</p>
          </div>
        </div>
      </div>
    </section>
  )
}