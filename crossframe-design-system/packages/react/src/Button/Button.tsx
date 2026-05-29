import React from 'react'
import { colors, radii, spacing, typography } from '@crossframe/tokens'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  children: React.ReactNode
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: colors.primary[600],
    color: '#fff',
    border: 'none',
  },
  secondary: {
    background: 'transparent',
    color: colors.primary[600],
    border: `1px solid ${colors.primary[600]}`,
  },
  ghost: {
    background: 'transparent',
    color: colors.neutral[700],
    border: 'none',
  },
  danger: {
    background: colors.danger[500],
    color: '#fff',
    border: 'none',
  },
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: {
    padding: `${spacing[1]} ${spacing[3]}`,
    fontSize: typography.fontSize.sm,
  },
  md: {
    padding: `${spacing[2]} ${spacing[4]}`,
    fontSize: typography.fontSize.base,
  },
  lg: {
    padding: `${spacing[3]} ${spacing[6]}`,
    fontSize: typography.fontSize.lg,
  },
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        borderRadius: radii.md,
        fontWeight: typography.fontWeight.medium,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        fontFamily: typography.fontFamily.sans,
        transition: 'opacity 0.2s',
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}