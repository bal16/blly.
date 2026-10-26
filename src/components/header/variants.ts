import { cva, type VariantProps } from "class-variance-authority";

// "shell" skin fuses with the canvas (docked, flat top corners); "island" = floating capsule at top-4.
// Position & shape change per skin (headerVariants); the rest is just color skinning.
const headerVariants = cva("fixed inset-x-0 z-50 transition-all duration-300", {
  variants: {
    skin: {
      island: "top-4",
      shell: "top-0",
    },
  },
  defaultVariants: { skin: "island" },
});

const navVariants = cva(
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-2 max-w-7xl mx-auto border px-4 py-3 sm:py-4 backdrop-blur-lg transition-all duration-300",
  {
    variants: {
      skin: {
        island: "rounded-full bg-background/80 border-border shadow-sm",
        shell: "rounded-b-2xl bg-hero-canvas border-transparent text-background",
      },
    },
    defaultVariants: { skin: "island" },
  },
);

const chipVariants = cva(
  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm no-underline transition-colors duration-300 sm:px-4 sm:py-2",
  {
    variants: {
      skin: {
        island: "border-border bg-background text-foreground",
        shell: "border-transparent bg-transparent text-background",
      },
    },
    defaultVariants: { skin: "island" },
  },
);

const linkVariants = cva("transition-colors", {
  variants: {
    skin: {
      island: "text-muted-foreground hover:text-foreground",
      shell: "text-background/70 hover:text-background",
    },
  },
  defaultVariants: { skin: "island" },
});

// Active class wins via the important modifier — stylesheet order no longer matters.
const activeVariants = cva("font-medium", {
  variants: {
    skin: {
      island: "text-foreground!",
      shell: "text-background!",
    },
  },
  defaultVariants: { skin: "island" },
});

const ctaVariants = cva("", {
  variants: {
    skin: {
      island: "rounded-full",
      // primary sinks into the canvas in both modes, so shell uses sheet tokens.
      shell: "bg-background hover:bg-background/80 text-foreground",
    },
  },
  defaultVariants: { skin: "island" },
});

export type HeaderSkin = NonNullable<VariantProps<typeof navVariants>["skin"]>;

export { headerVariants, navVariants, chipVariants, linkVariants, activeVariants, ctaVariants };
