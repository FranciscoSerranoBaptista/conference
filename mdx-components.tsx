import type { MDXComponents } from 'mdx/types'
import type { ComponentPropsWithoutRef } from 'react'

const components: MDXComponents = {
  h1: ({ children, ...props }: ComponentPropsWithoutRef<'h1'>) => (
    <h1
      {...props}
      className="mt-0 text-4xl leading-tight tracking-tight sm:text-5xl"
      style={{ fontFamily: 'var(--font-dm-sans)' }}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      {...props}
      className="mt-20 text-xs uppercase tracking-widest"
      style={{ fontFamily: 'var(--font-dm-sans)', color: '#8A8A8A' }}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: ComponentPropsWithoutRef<'h3'>) => (
    <h3 {...props} className="mt-8 text-lg font-medium leading-relaxed">
      {children}
    </h3>
  ),
  p: ({ children, ...props }: ComponentPropsWithoutRef<'p'>) => (
    <p {...props} className="mt-4 text-base leading-relaxed">
      {children}
    </p>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<'ul'>) => (
    <ul {...props} className="mt-4 list-disc space-y-3 pl-6 text-base leading-relaxed">
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<'ol'>) => (
    <ol {...props} className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed">
      {children}
    </ol>
  ),
  a: ({ children, ...props }: ComponentPropsWithoutRef<'a'>) => (
    <a {...props} className="underline underline-offset-2">
      {children}
    </a>
  ),
}

export function useMDXComponents(): MDXComponents {
  return components
}
