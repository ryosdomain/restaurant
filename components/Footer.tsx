import React from 'react'
import { Logo } from './Logo'

const Footer = () => {
  return (
    <div>
        <footer className="bg-[#122018] px-5 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
              Seasonal Mediterranean cooking in the heart of the neighborhood.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60">
            <button >Admin demo</button>
            <button >Staff demo</button>
            <button >Customer account</button>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer