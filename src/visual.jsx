import React from 'react'
import { photo } from './data'

export const arrow = <span className="diagonal-arrow" aria-hidden="true" />
export const number = (index) => String(index + 1).padStart(2, '0')

export function Image({ name, className = '', eager = false, width }) {
  const { src, alt, fallback } = photo(name, width)
  return <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={(event) => {
    if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback
  }} />
}

export function Mark({ shape }) {
  return <span className={`mark mark-${shape}`} aria-hidden="true"><i /></span>
}
