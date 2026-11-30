'use client'

// 外链按钮：HeroUI 3 的 Button 不接受 href（render 也约定 button 不能换
// 渲染成 a），与参考实现（token-usage landing）同款：onPress + window.open
// 新窗口打开。可爬的文本外链由 Footer 的裸 <a> 承担。

import type { CSSProperties, ReactNode } from 'react'

import { Button } from '@heroui/react'

interface ExternalButtonProps {
  href: string
  children: ReactNode
  className?: string
  isIconOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
  style?: CSSProperties
  variant?: 'primary' | 'outline' | 'tertiary' | 'ghost'
  ariaLabel?: string
}

export function ExternalButton({
  href,
  children,
  className,
  isIconOnly,
  size,
  style,
  variant,
  ariaLabel,
}: ExternalButtonProps) {
  return (
    <Button
      aria-label={ariaLabel}
      className={className}
      isIconOnly={isIconOnly}
      onPress={() => window.open(href, '_blank', 'noopener,noreferrer')}
      size={size}
      style={style}
      variant={variant}
    >
      {children}
    </Button>
  )
}
