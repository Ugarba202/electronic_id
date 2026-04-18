export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-6 backdrop-blur-xl bg-white/60 border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
      {children}
    </div>
  );
}