export default function Gallery() {
  // Use placeholder images from Unsplash or similar, replace later!
  const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
  ]
  return (
    <section className="py-16 bg-gray-100" id="gallery">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((src, i) => (
            <div key={i} className="overflow-hidden rounded shadow hover:scale-105 transition">
              <img src={src} alt={`Wire EDM example ${i + 1}`} className="w-full h-56 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}