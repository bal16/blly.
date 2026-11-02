import { cva, type VariantProps } from 'class-variance-authority';

// "shell" fuses with the hero canvas on the framed landing; "island" floats at top-4.
// Only `top` is animated so a theme switch never drags the shell.
const headerVariants = cva('fixed inset-x-0 z-50 transition-[top] duration-300', {
  variants: {
    skin: {
      island: 'top-4',
      shell: 'top-0',
    },
  },
  defaultVariants: { skin: 'island' },
});

// nav-morph (see styles.css): colors settle with the page at 150ms; radius/shadow keep the 300ms skin float.
const navVariants = cva(
  'mx-auto flex max-w-[min(20rem,calc(100%-2rem))] flex-wrap items-center justify-between gap-x-3 gap-y-2 border px-4 py-3 backdrop-blur-lg nav-morph sm:max-w-[min(36rem,calc(100%-2rem))] sm:py-4 md:max-w-[min(44rem,calc(100%-2rem))] lg:max-w-[min(56rem,calc(100%-2rem))] xl:max-w-[min(72rem,calc(100%-2rem))]',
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
