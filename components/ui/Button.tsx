import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.scss';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'secondaryHigh'
  | 'ghost'
  | 'iconCircle';
type ButtonSize = 'md' | 'sm';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidthMobile?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
  className?: string;
  children?: ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
};

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidthMobile = false,
    leftIcon,
    rightIcon,
    className = '',
    children,
  } = props;

  const classes = [
    styles.button,
    styles[variant],
    variant !== 'iconCircle' ? styles[size] : '',
    fullWidthMobile ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon ? <Icon name={leftIcon} size={18} /> : null}
      {children}
      {rightIcon ? (
        <Icon name={rightIcon} size={18} className={styles.iconArrow} />
      ) : null}
    </>
  );

  if (typeof props.href === 'string') {
    const { href, ariaLabel, target, rel } = props;
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={target ?? '_blank'}
          rel={rel ?? 'noopener noreferrer'}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  const buttonProps: ButtonHTMLAttributes<HTMLButtonElement> = {
    type: props.type ?? 'button',
    disabled: props.disabled,
    onClick: props.onClick,
    'aria-label': props['aria-label'],
    'aria-expanded': props['aria-expanded'],
    'aria-controls': props['aria-controls'],
    name: props.name,
    value: props.value,
    title: props.title,
    id: props.id,
  };

  return (
    <button {...buttonProps} className={classes}>
      {content}
    </button>
  );
}
