import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

/** The official TryGone turtle mark beside the serif wordmark. Colour is inherited. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TryGone home"
      className={cn("group inline-flex items-center gap-2 font-serif text-[1.65rem] leading-none tracking-tight", className)}
    >
      {/* Pre-sized 82×96 asset shown at 32px tall (3× density), served as-is so it stays crisp. */}
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={27}
        height={32}
        unoptimized
        style={{ width: 27, height: 32 }}
        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
      <span>
        Try<span className="italic">Gone</span>
      </span>
    </Link>
  );
}
