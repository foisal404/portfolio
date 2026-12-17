import Image from "next/image";
import profilePic from "../../../public/assets/profilepicii.jpg";

export default function PortraitCard() {
  return (
    <figure className="card portrait">
      <Image
        src={profilePic}
        alt="Portrait of Foisal Ahmmed Shagor"
        fill
        draggable={false}
        sizes="(min-width: 1208px) 273px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
      />
    </figure>
  );
}
