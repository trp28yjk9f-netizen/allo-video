import { Composition } from "remotion";
import { AlloVideo } from "./Video";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AlloVideo"
      component={AlloVideo}
      durationInFrames={960}
      fps={60}
      width={1080}
      height={1920}
    />
  );
};
