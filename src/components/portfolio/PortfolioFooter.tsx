import { Mail, Phone } from 'lucide-react'
import { profile } from './portfolio.data'

export function PortfolioFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#101828]/5 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left lg:px-12">
        <div>
          <p className="text-sm font-semibold text-[#101828]">{profile.name}</p>
          <p className="text-xs text-[#667085]">{profile.designation}</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[#667085] transition-colors hover:text-[#14B8A6]"
          >
            <Mail size={18} />
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            aria-label="Phone"
            className="text-[#667085] transition-colors hover:text-[#14B8A6]"
          >
            <Phone size={18} />
          </a>
        </div>

        <p className="text-xs text-[#667085]">
          &copy; {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
