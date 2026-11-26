import Image from "next/image";
import VideoCarousel, { type VideoItem } from "./VideoCarousel";
import bgPhoto from "@/public/images/show-2.jpg";
import thumb from "@/public/images/video-thumb.jpg";

const YOUTUBE_LINK = "https://www.youtube.com/@DaniMoraisOficial";
const MARQUEE_TEXT = "Assista agora ✦ Assista agora ✦ Assista agora ✦ Assista agora ✦";

const VIDEOS: VideoItem[] = [
  { id: "qfE2GBLMpR4", title: "Mal Acostumado (Ao Vivo)", thumb },
  { id: "6tWro5v-IU8", title: "Eva / Você e Eu / Me Abraça / Cobertor — Pode Chegar #1" },
  { id: "SUqpc-WcvvI", title: "Flores / Não Tem Lua — Pode Chegar #1" },
  { id: "OeF50eSSgCU", title: "Cuida de Mim — Pode Chegar #1" },
];

export default function Videos() {
  return (
    <section className="videos" id="videos">
      <div className="videos-bg">
        <Image src={bgPhoto} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="content wrap">
        <h2>Vídeos</h2>
        <VideoCarousel videos={VIDEOS} />
        <div className="video-marquee">
          <div className="video-marquee-track">
            <span>{MARQUEE_TEXT}</span>
            <span>{MARQUEE_TEXT}</span>
          </div>
        </div>
        <div className="video-cta">
          <a className="btn btn-pink" href={YOUTUBE_LINK} target="_blank" rel="noopener">
            Inscrever-se no YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
