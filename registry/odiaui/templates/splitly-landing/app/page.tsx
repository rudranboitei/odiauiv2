import {
  SplitlyFaq,
  SplitlyFeatures,
  SplitlyFooter,
  SplitlyHero,
  SplitlyHowItWorks,
  SplitlyInsideApp,
} from "@/components/splitly";

/*
  Section order and surfaces
    hero          paper
    how it works  white   (sheet)
    inside app    paper   (sheet)
    features      white   (sheet)
    faq           white
    footer        ink     (sheet)

  `sheet` makes a section slide over the one above it with a rounded top edge.
  Remove the class from any section you want flush.
*/
export default function Home() {
  return (
    <>
      <main>
        <SplitlyHero />
        <SplitlyHowItWorks className="sheet" />
        <SplitlyInsideApp className="sheet" />
        <SplitlyFeatures className="sheet" />
        <SplitlyFaq />
      </main>
      <SplitlyFooter className="sheet" />
    </>
  );
}
