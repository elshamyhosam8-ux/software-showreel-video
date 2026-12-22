import { Composition } from "remotion";
import { Showreel } from "./Showreel";
import { showreelConfig } from "./config/showreelConfig";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Showreel"
    component={Showreel}
    durationInFrames={showreelConfig.durationInSeconds * showreelConfig.fps}
    fps={showreelConfig.fps}
    width={showreelConfig.width}
    height={showreelConfig.height}
  />
);
