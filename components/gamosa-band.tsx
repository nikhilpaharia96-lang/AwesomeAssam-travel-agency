// Woven border inspired by the Assamese gamosa.
export default function GamosaBand() {
  return (
    <div aria-hidden="true" className="h-5 w-full border-y-4 border-[#B3202A] bg-white"
      style={{ backgroundImage: "repeating-linear-gradient(45deg,#B3202A 0 3px,transparent 3px 9px),repeating-linear-gradient(-45deg,#B3202A 0 3px,transparent 3px 9px)" }} />
  );
}
