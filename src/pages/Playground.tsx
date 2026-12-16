import BuildRoad from "@/components/playground/BuildRoad";
import MissedCallPhone from "@/components/playground/MissedCallPhone";
import ReviewsPhone from "@/components/playground/ReviewsPhone";
import styles from "./Playground.module.css";

const Divider = ({ name }: { name: string }) => (
  <div className="home-shell">
    <h2 className={`${styles.divider} font-sans`}>{name}</h2>
  </div>
);

export default function Playground() {
  return (
    <div className="hero-warm">
      <div className="home-shell py-12 text-center">
        <h1 className="font-display text-4xl md:text-6xl">The Playground</h1>
        <p className="mt-4 font-sans text-lg">New ideas get tried here first.</p>
      </div>
      <section className="home-shell py-12">
        <video
          className="w-full aspect-video rounded-xl object-cover"
          src="https://drive.google.com/uc?export=download&id=1EaNHabhFlo13gEU0NKIXVHN_S45gZCvO"
          autoPlay
          muted
          loop
          playsInline
        />
        <p className="mt-3 text-center font-sans text-sm text-muted-foreground">
          Morph test: one call becomes a booked job.
        </p>
      </section>
      <Divider name="THE BUILD" />
      <BuildRoad />
      <Divider name="THE REVIEWS SYSTEM" />
      <ReviewsPhone />
      <Divider name="THE MISSED CALL" />
      <MissedCallPhone />
      <p className="home-shell py-12 text-center font-sans text-lg">Winners graduate to the real pages.</p>
    </div>
  );
}
