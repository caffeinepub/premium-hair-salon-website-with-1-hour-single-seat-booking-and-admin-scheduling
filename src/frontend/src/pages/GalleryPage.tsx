export default function GalleryPage() {
  const images = [
    {
      src: '/assets/generated/gallery-01.dim_1200x800.png',
      alt: 'Luxurious salon interior',
    },
    {
      src: '/assets/generated/gallery-02.dim_1200x800.png',
      alt: 'Professional haircutting tools',
    },
    {
      src: '/assets/generated/gallery-03.dim_1200x800.png',
      alt: 'Premium barber chair',
    },
    {
      src: '/assets/generated/gallery-04.dim_1200x800.png',
      alt: 'Styled hair finish',
    },
    {
      src: '/assets/generated/gallery-05.dim_1200x800.png',
      alt: 'Premium grooming products',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Gallery</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Take a look at our premium facility and the exceptional work we deliver
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-[3/2] overflow-hidden rounded-lg border border-border bg-muted"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
