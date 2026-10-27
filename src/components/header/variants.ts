import { cva, type VariantProps } from 'class-variance-authority';

// "shell" skin fuses with the canvas (docked, flat top corners); "island" = floating capsule at top-4.
// Position & shape change per skin (headerVariants); the rest is just color skinning.
// Only `top` is animated on the shell itself, so the theme switch never drags it.
const headerVariants = cva('fixed inset-x-0 z-50 transition-[top] duration-300', {
  variants: {
    skin: {
      island: 'top-4',
      shell: 'top-0',
    },
  },
  defaultVariants: { skin: 'island' },
});

// nav-morph splits the timing (see styles.css): theme colors settle at 150ms with the
// page; radius/shadow/padding keep the 300ms skin-morph float of the original design.
const navVariants = cva(
  'mx-auto flex max-w-xs flex-wrap items-center justify-between gap-x-3 gap-y-2 border px-4 py-3 backdrop-blur-lg nav-morph sm:max-w-xl sm:py-4 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl',
  {
    variants: {
      skin: {
        island: 'rounded-full border-border bg-background/80 shadow-sm',
        shell: 'rounded-b-2xl border-transparent bg-hero-canvas text-background',
      },
    },
    defaultVariants: { skin: 'island' },
  },
);

const chipVariants = cva(
  // No duration override: theme colors finish at the page default 150ms.
  'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm no-underline transition-colors sm:px-4 sm:py-2',
  {
    variants: {
      skin: {
        island: 'border-border bg-background text-foreground',
        shell: 'border-transparent bg-transparent text-background',
      },
    },
    defaultVariants: { skin: 'island' },
  },
);

const linkVariants = cva('transition-colors', {
  variants: {
    skin: {
      island: 'text-muted-foreground hover:text-foreground',
      shell: 'text-background/70 hover:text-background',
    },
  },
  defaultVariants: { skin: 'island' },
});

// Active class wins via the important modifier — stylesheet order no longer matters.
const activeVariants = cva('font-medium', {
  variants: {
    skin: {
      island: 'text-foreground!',
      shell: 'text-background!',
    },
  },
  defaultVariants: { skin: 'island' },
});

const ctaVariants = cva('', {
  variants: {
    skin: {
      island: 'rounded-full',
      // primary sinks into the canvas in both modes, so shell uses sheet tokens.
      shell: 'bg-background text-foreground hover:bg-background/80',
    },
  },
  defaultVariants: { skin: 'island' },
});

export type HeaderSkin = NonNullable<VariantProps<typeof navVariants>['skin']>;

export {
  headerVariants,
  navVariants,
  chipVariants,
  linkVariants,
  activeVariants,
  ctaVariants,
};
