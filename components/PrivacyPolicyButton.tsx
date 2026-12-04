'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function PrivacyPolicyButton() {
  const pathname = usePathname()

  // Hide the floating button when already viewing the Privacy Policy page
  if (pathname === '/privacy-policy') {
    return null
  }

  // Stage 4 and 5 render a fixed bottom action bar on screens smaller than lg (< 1024px)
  const hasMobileBottomBar = pathname === '/stage/4' || pathname === '/stage/5'

  return (
    <Link
      href="/privacy-policy"
      aria-label="View Privacy Policy"
      className={`fixed right-4 sm:right-6 z-40 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#333333] bg-white/85 backdrop-blur-md border border-[#E0E0E0] shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#C62828]/50 hover:text-[#C62828] hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 select-none ${
        hasMobileBottomBar ? 'bottom-[76px] lg:bottom-5' : 'bottom-4 sm:bottom-5'
      }`}
    >
      <svg
        className="w-3.5 h-3.5 text-[#C62828] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      <span>Privacy Policy</span>
    </Link>
  )
}
