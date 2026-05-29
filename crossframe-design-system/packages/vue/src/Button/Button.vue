<template>
  <button
    :disabled="disabled || loading"
    :style="buttonStyle"
    @click="onClick"
  >
    {{ loading ? 'Loading...' : $slots.default ? '' : label }}
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { colors, radii, spacing, typography } from '@crossframe/tokens'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  label?: string
  onClick?: () => void
}>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
})

const variantStyles: Record<ButtonVariant, Partial<CSSStyleDeclaration>> = {
  primary:   { background: colors.primary[600], color: '#fff', border: 'none' },
  secondary: { background: 'transparent', color: colors.primary[600], border: `1px solid ${colors.primary[600]}` },
  ghost:     { background: 'transparent', color: colors.neutral[700], border: 'none' },
  danger:    { background: colors.danger[500], color: '#fff', border: 'none' },
}

const sizeStyles: Record<ButtonSize, Partial<CSSStyleDeclaration>> = {
  sm: { padding: `${spacing[1]} ${spacing[3]}`, fontSize: typography.fontSize.sm },
  md: { padding: `${spacing[2]} ${spacing[4]}`, fontSize: typography.fontSize.base },
  lg: { padding: `${spacing[3]} ${spacing[6]}`, fontSize: typography.fontSize.lg },
}

const buttonStyle = computed(() => ({
  ...variantStyles[props.variant],
  ...sizeStyles[props.size],
  borderRadius: radii.md,
  fontWeight:   String(typography.fontWeight.medium),
  cursor:       props.disabled || props.loading ? 'not-allowed' : 'pointer',
  opacity:      props.disabled ? '0.5' : '1',
  fontFamily:   typography.fontFamily.sans,
  transition:   'opacity 0.2s',
}))
</script>