import { tv } from "tailwind-variants";
import { AboutSection } from "./AboutSection";

const aboutStageStyles = tv({
  slots: {
    stage: "relative",
  },
});

export function AboutStage() {
  const { stage } = aboutStageStyles();

  return (
    <div className={stage()}>
      <AboutSection />
    </div>
  );
}
