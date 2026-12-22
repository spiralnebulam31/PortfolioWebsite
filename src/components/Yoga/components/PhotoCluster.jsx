import Image from "next/image";

// One large arch-shaped photo, with up to three small round photos
// overlapping its edges (see .yoga-cluster in YogaAboutMe.scss).
const PhotoCluster = ({ photos }) => {
  const [main, ...small] = photos;

  return (
    <div className={`yoga-cluster yoga-cluster--${small.length}`}>
      <div className="yoga-cluster__main">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          sizes="(min-width: 768px) 40vw, 85vw"
          placeholder="blur"
          style={{ objectPosition: main.position }}
          className="yoga-cluster__image"
        />
      </div>

      {small.slice(0, 3).map((photo, index) => (
        <div key={photo.alt} className={`yoga-cluster__small yoga-cluster__small--${index + 1}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 15vw, 30vw"
            placeholder="blur"
            style={{ objectPosition: photo.position }}
            className="yoga-cluster__image"
          />
        </div>
      ))}
    </div>
  );
};

export default PhotoCluster;
