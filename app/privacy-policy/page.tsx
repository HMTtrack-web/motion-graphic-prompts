import type { Metadata } from 'next'
import Link from 'next/link'
import { MotionBrand } from '@/components/MotionBrand'

export const metadata: Metadata = {
  title: 'Privacy Policy — MotionGraphicsPrompts',
  description:
    'Learn how MotionGraphicsPrompts (graphicmotion.me) handles your prompt inputs, browser storage, and analytics.',
}

const POLICY_SECTIONS = [
  {
    title: '1. Overview',
    body: [
      'MotionGraphicsPrompts (graphicmotion.me, "we", "our", or "the website", an initiative by HMT) is a browser-based prompt generation tool for motion graphics creators. You can use the website freely without creating an account, signing in, or providing your name, email address, or payment details.',
    ],
  },
  {
    title: '2. Information You Enter (Topics, Scripts & Prompts)',
    body: [
      'When you submit a topic, narration script, or visual theme selection, that input is sent over HTTPS to our Next.js API routes and forwarded to the Google Gemini API solely to generate your requested titles, scripts, scene plans, image prompts, and motion prompts.',
      'We do not operate a user database and do not permanently store your submitted scripts or generated prompts on our own servers. Please avoid entering sensitive personal, confidential, or regulated information into prompt inputs.',
    ],
  },
  {
    title: '3. Local Browser Storage',
    body: [
      'To keep your workflow fast and convenient without requiring accounts, your browser stores project data locally on your own device:',
      '• localStorage: saves up to 10 recent completed projects (mf_history) and caches daily trending video topic suggestions (mf_daily_ideas and mf_daily_ideas_date).',
      '• sessionStorage: temporarily preserves your active wizard progress (mgp-session) as you move between stages.',
      'This data stays in your browser and can be removed at any time by clearing your browser site data or storage.',
    ],
  },
  {
    title: '4. Analytics & Cookies',
    body: [
      'We use Vercel Web Analytics (@vercel/analytics) to understand overall traffic and usage trends through aggregated, privacy-focused metrics without third-party advertising trackers or cross-site profiling.',
    ],
  },
  {
    title: '5. Third-Party Services',
    body: [
      'MotionGraphicsPrompts relies on Google Gemini API (Google LLC) to process prompt generation requests and Vercel for application hosting and privacy-focused web analytics. Your use of the site is also subject to the applicable privacy practices of these infrastructure and AI service providers.',
    ],
  },
  {
    title: '6. Children’s Privacy',
    body: [
      'MotionGraphicsPrompts is not directed to children under the age of 13, and we do not knowingly collect personal information from children.',
    ],
  },
  {
    title: '7. Updates to This Policy',
    body: [
      'We may update this Privacy Policy occasionally to reflect improvements to the website or legal requirements. Any changes will be posted on this page with a revised effective date.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen flex flex-col px-6 py-10">
      {/* Top-left brand link matching homepage style */}
      <header className="max-w-[860px] mx-auto w-full flex items-center justify-between mb-8">
        <Link
          href="/"
          className="text-[20px] font-black tracking-tight text-[#8b0000] drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)] hover:opacity-85 transition-opacity"
        >
          <MotionBrand />
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-[#333333] bg-white/80 backdrop-blur-md border border-white/80 shadow-sm hover:border-[#C62828]/50 hover:text-[#C62828] transition-all"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </header>

      <article className="max-w-[860px] mx-auto w-full rounded-[24px] bg-white/55 backdrop-blur-[18px] border border-white/70 shadow-[0_12px_36px_rgba(0,0,0,0.08)] p-6 sm:p-10 mb-10">
        <div className="liquid-header-pill inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-5">
          <svg
            className="w-4 h-4 text-[#C62828]"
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
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#333333]">
            Legal &amp; Privacy
          </span>
        </div>

        <h1 className="text-[32px] sm:text-[40px] font-extrabold text-[#111111] tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-[13px] font-medium text-[#555555] mb-8">
          Effective Date: December 4, 2026
        </p>

        <div className="space-y-6">
          {POLICY_SECTIONS.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl bg-white/65 border border-white/80 p-5 sm:p-6 shadow-[0_4px_16px_rgba(0,0,0,0.03)]"
            >
              <h2 className="text-[17px] font-bold text-[#111111] mb-2.5">
                {section.title}
              </h2>
              <div className="space-y-2.5 text-[14.5px] leading-relaxed text-[#444444]">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[12.5px] text-[#555555] font-medium">
            MotionGraphicsPrompts — An initiative by HMT
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold text-[13.5px] px-5 py-2.5 transition-colors"
          >
            Return to Generator →
          </Link>
        </div>
      </article>
    </div>
  )
}
