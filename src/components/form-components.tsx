import type React from "react"
import { Link } from "react-router-dom"
import type { SettingsLogoLiteFragment } from "../../lib/basehub/fragments" // Declared the variable before using it

export function FormLayout({
  children,
  title,
  subtitle,
  settingsLogoLite,
}: {
  title: string
  subtitle: React.ReactNode
  children: React.ReactNode
  settingsLogoLite: SettingsLogoLiteFragment
}) {
  const logoLite = settingsLogoLite.logoLite

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 rounded-xl border border-[--surface-secondary] bg-[--surface-primary] p-5 shadow-md dark:border-[--dark-border] dark:bg-[--dark-surface-secondary] dark:shadow-none">
      <header className="flex flex-col gap-3">
        <img
          alt="Logo"
          className="size-8 self-start"
          height={logoLite.height}
          src={logoLite.url || "/placeholder.svg"}
          width={logoLite.width}
        />
      </header>
      {children}
    </div>
  )
}

function CustomAnchor({ children, to, ...props }: React.AllHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return (
    <Link className="text-[--accent-500] hover:underline" to={to} {...props}>
      {children}
    </Link>
  )
}
