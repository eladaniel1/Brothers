import LcpImage from '@/components/LcpImage';
import { servicePhotos } from '@/data/servicePhotos';

const Frame = ({ photo }) => (
    <figure className="svc-photo">
        <LcpImage
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            loading="lazy"
            decoding="async"
        />
    </figure>
);

export const PhotoStrip = ({ slug, skip = [] }) => {
    const photos = servicePhotos[slug]?.strip?.filter((photo) => !skip.includes(photo.src));
    if (!photos?.length) return null;
    return (
        <div className={`svc-gallery count-${photos.length}`}>
            {photos.map((photo) => (
                <Frame key={photo.src} photo={photo} />
            ))}
        </div>
    );
};
