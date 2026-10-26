import { Link } from "@tanstack/react-router";

import { chipVariants, type HeaderSkin } from "./variants";

export default function LogoChip({ skin }: { skin: HeaderSkin }) {
  return (
    <h2 className="m-0 shrink-0 text-base font-semibold tracking-tight">
      <Link to="/" className={chipVariants({ skin })}>
        <span className="h-2 w-2 rounded-full bg-linear-to-r from-teal-500 to-teal-400" />
        blly.
      </Link>
    </h2>
  );
}
