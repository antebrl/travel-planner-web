interface PhotoGalleryProps {
  images: string[];
  altPrefix: string;
  onImageClick?: (index: number) => void;
}

export const PhotoGallery = ({
  images,
  altPrefix,
  onImageClick,
}: PhotoGalleryProps) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
      {images.map((image, index) => (
        <div
          key={index}
          className="aspect-square overflow-hidden rounded-md cursor-pointer"
          onClick={() => onImageClick?.(index)}
        >
          <img
            src={image}
            alt={`${altPrefix} ${index + 1}`}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
      ))}
    </div>
  );
};

export const HeroImageGallery = ({
  images,
  currentIndex,
  onImageChange,
}: {
  images: string[];
  currentIndex: number;
  onImageChange: (index: number) => void;
}) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
      {images.map((_, index) => (
        <button
          key={index}
          className={`w-2 h-2 rounded-full ${
            index === currentIndex ? "bg-white" : "bg-white/50"
          }`}
          onClick={() => onImageChange(index)}
        />
      ))}
    </div>
  );
};
