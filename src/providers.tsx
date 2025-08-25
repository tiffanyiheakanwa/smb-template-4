import type React from "react"
import { ThemeProvider } from "~/components/theme-provider"
import { BaseHubThemeProvider } from "~/context/basehub-theme-provider"
import { TooltipProvider } from "~/common/tooltip"
import type { BaseHubTheme } from "~/context/basehub-theme-provider"

export function Providers({ children, theme }: { children: React.ReactNode; theme: BaseHubTheme }) {
  return (
    <ThemeProvider enableSystem attribute="class" defaultTheme="system">
      <BaseHubThemeProvider theme={theme} />
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeProvider>
  )
}
