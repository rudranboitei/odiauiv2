import { BeforeAfterSlider } from "@/components/ui/before-after-slider";

export default function BeforeAfterSliderDemo() {
  return (
    <BeforeAfterSlider
      className="max-w-lg"
      before={<div className="grid size-full place-items-center bg-zinc-300 [background-image:radial-gradient(circle_at_30%_30%,#fff8,transparent_40%)] text-zinc-600"><p className="text-3xl font-semibold tracking-tight blur-[1.5px] grayscale">Old design</p></div>}
      after={<div className="grid size-full place-items-center bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 text-white"><p className="text-3xl font-semibold tracking-tight">New design</p></div>}
    />
  );
}
