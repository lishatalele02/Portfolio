import TrafficLights from "./TrafficLights";

export default function OSWindow({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`os-window-shadow rounded-2xl border border-border overflow-hidden bg-panel backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border-b border-border">
        <TrafficLights />
        <span className="font-mono text-[11px] text-white/40 ml-2 truncate">
          {title}
        </span>
      </div>
      <div className="p-6 sm:p-8">{children}</div>
    </div>
  );
}
