import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { tv, type VariantProps } from 'tailwind-variants';

const navbarRoot = tv({
  base: ['flex h-14 items-center bg-bg-page px-6'],
  variants: {
    variant: {
      default: ['border-b border-border-primary'],
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface NavbarRootProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof navbarRoot> {}

export const NavbarRoot = forwardRef<HTMLDivElement, NavbarRootProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        className={navbarRoot({ variant, className })}
        ref={ref}
        {...props}
      />
    );
  }
);

NavbarRoot.displayName = 'NavbarRoot';

export interface NavbarLogoProps extends HTMLAttributes<HTMLDivElement> {
  text?: string;
}

export const NavbarLogo = forwardRef<HTMLDivElement, NavbarLogoProps>(
  ({ className, text = 'devroast', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={twMerge('flex items-center gap-2', className)}
        {...props}
      >
        <span className="font-mono text-xl font-bold text-accent-green">
          {'>'}
        </span>
        <span className="font-mono text-lg font-medium text-text-primary">
          {text}
        </span>
      </div>
    );
  }
);

NavbarLogo.displayName = 'NavbarLogo';

export interface NavbarSpacerProps extends HTMLAttributes<HTMLDivElement> {}

export const NavbarSpacer = forwardRef<HTMLDivElement, NavbarSpacerProps>(
  ({ ...props }, ref) => {
    return <div ref={ref} className="flex-1" {...props} />;
  }
);

NavbarSpacer.displayName = 'NavbarSpacer';

export interface NavbarLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const NavbarLink = forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ className, href, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={twMerge(
          'font-mono text-sm text-text-secondary hover:text-text-primary transition-colors',
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);

NavbarLink.displayName = 'NavbarLink';

export interface NavbarLinksProps extends HTMLAttributes<HTMLDivElement> {}

export const NavbarLinks = forwardRef<HTMLDivElement, NavbarLinksProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={twMerge('flex items-center gap-6', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

NavbarLinks.displayName = 'NavbarLinks';
