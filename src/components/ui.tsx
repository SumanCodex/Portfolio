import type { ReactNode } from 'react'
export const Link = ({ url, children, className = 'link' }: { url: string; children: ReactNode; className?: string }) =>
  url ? <a className={className} href={url} {...(url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children} ↗</a> : null
export const Section = ({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) =>
  <section id={id} className="section reveal"><p className="label">[ 0{n} / {id.toUpperCase()} ]</p><h2>{title}</h2>{children}</section>
