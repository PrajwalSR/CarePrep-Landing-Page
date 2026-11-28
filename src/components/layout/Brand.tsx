import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export function Brand({ onDark = false, onClick }: { onDark?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" className={clsx("brand", onDark && "brand--on-dark")} onClick={onClick}>
      <Image src="/brand/careprep-34-mark.svg" width={40} height={34} alt="" unoptimized />
      <span>CarePrep</span>
    </Link>
  );
}
