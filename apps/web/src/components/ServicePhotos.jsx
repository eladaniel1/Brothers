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

export const LeadPhoto = ({ slug }) => {
    const photo = servicePhotos[slug]?.lead;
    if (!photo) return null;
    return (
        <div className="svc-lead">
            <Frame photo={photo} />
        </div>
    );
};

export const PhotoStrip = ({ slug }) => {
    const photos = servicePhotos[slug]?.strip;
    if (!photos?.length) return null;
    return (
        <div className={`svc-gallery count-${photos.length}`}>
            {photos.map((photo) => (
                <Frame key={photo.src} photo={photo} />
            ))}
        </div>
    );
};
