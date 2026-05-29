import { colors, radii, spacing, typography } from '@crossframe/tokens'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary:   `background: ${colors.primary[600]}; color: #fff; border: none;`,
  secondary: `background: transparent; color: ${colors.primary[600]}; border: 1px solid ${colors.primary[600]};`,
  ghost:     `background: transparent; color: ${colors.neutral[700]}; border: none;`,
  danger:    `background: ${colors.danger[500]}; color: #fff; border: none;`,
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: `padding: ${spacing[1]} ${spacing[3]}; font-size: ${typography.fontSize.sm};`,
  md: `padding: ${spacing[2]} ${spacing[4]}; font-size: ${typography.fontSize.base};`,
  lg: `padding: ${spacing[3]} ${spacing[6]}; font-size: ${typography.fontSize.lg};`,
}

export class CfButton extends HTMLElement {
  private button: HTMLButtonElement

  static get observedAttributes() {
    return ['variant', 'size', 'disabled', 'loading']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.button = document.createElement('button')
    this.shadowRoot!.appendChild(this.button)
  }

  connectedCallback() {
    this.button.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('cf-click', { bubbles: true }))
    })
    this.render()
  }

  attributeChangedCallback() {
    this.render()
  }

  private render() {
    const variant = (this.getAttribute('variant') as ButtonVariant) || 'primary'
    const size    = (this.getAttribute('size') as ButtonSize) || 'md'
    const disabled = this.hasAttribute('disabled')
    const loading  = this.hasAttribute('loading')

    this.button.disabled = disabled || loading
    this.button.textContent = loading ? 'Loading...' : this.textContent || ''

    this.button.style.cssText = `
      ${variantStyles[variant]}
      ${sizeStyles[size]}
      border-radius: ${radii.md};
      font-weight: ${typography.fontWeight.medium};
      font-family: ${typography.fontFamily.sans};
      cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
      opacity: ${disabled ? '0.5' : '1'};
      transition: opacity 0.2s;
    `
  }
}

customElements.define('cf-button', CfButton)