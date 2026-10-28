import { cn } from '#/lib/utils';

type CardProps = { open?: boolean };

export const WorkCard = ({ open = false }: CardProps) => (
  <div
    aria-expanded={open}
    className={cn(
      'min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-3xl bg-accent p-5 text-center',
      'transition-[flex-grow] duration-300 ease-out motion-reduce:transition-none',
      'sm:min-h-[75svh]',
      open && 'flex-18 sm:flex-12',
    )}
  >
    a
  </div>
);
