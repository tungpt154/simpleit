import React from "react";
import { Composition } from "remotion";
import { Episode, EpisodeProps, TAIL } from "./Episode";
import { H, W } from "./theme";
// Mỗi tập: một <Composition>, dữ liệu nằm trong thư mục tập (beats.json = hình, vo.json = thời gian từ scripts/tts/render.py).
import alg01Spec from "../../../episodes/2026-061-alg01-0-1-cong-0-2/video/beats.json";
import alg01Vo from "../../../episodes/2026-061-alg01-0-1-cong-0-2/assets/audio/vo.vi/vo.json";
import alg01Audio from "../../../episodes/2026-061-alg01-0-1-cong-0-2/assets/audio/vo.vi/vo.vi.wav";

const FPS = 30;
const frames = (p: EpisodeProps) => Math.ceil((p.vo.total + TAIL) * FPS);

export const RemotionRoot: React.FC = () => {
  const alg01 = { spec: alg01Spec, vo: alg01Vo, audio: alg01Audio } as EpisodeProps;
  return (
    <>
      <Composition id="ALG01" component={Episode} durationInFrames={frames(alg01)} fps={FPS} width={W} height={H} defaultProps={alg01} />
    </>
  );
};
