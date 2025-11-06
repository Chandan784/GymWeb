export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80",
  ];

  return (
    <section id="gallery" className="py-16">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-theme mb-6">
          Gallery
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`gallery-${i}`}
              className="rounded-lg object-cover w-full h-64 shadow"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
