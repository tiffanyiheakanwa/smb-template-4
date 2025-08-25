import { Routes, Route } from "react-router-dom"
import { Providers } from "./providers"
import { HomePage } from "./pages/HomePage"
import { AboutPage } from "./pages/AboutPage"
import { ProjectsPage } from "./pages/ProjectsPage"
import { ContactPage } from "./pages/ContactPage"
import { Newsletter } from "~/app/_sections/newsletter"
import { basehub } from "basehub"
import { footerFragment, headerFragment } from "~/lib/basehub/fragments"
import { themeFragment } from "~/context/basehub-theme-provider"
import { useEffect, useState } from "react"

const defaultTheme = {
  accent: { _500: "#000000" },
  surface: { primary: "#ffffff" },
  text: { primary: "#000000" }
}

const defaultSiteData = {
  settings: {
    theme: defaultTheme,
    logo: {
      dark: { url: "/placeholder-logo.svg", alt: "Logo", width: 100, height: 40 },
      light: { url: "/placeholder-logo.svg", alt: "Logo", width: 100, height: 40 }
    }
  },
  header: { navbar: { items: [] }, rightCtas: { items: [] } },
  footer: {
    newsletter: { title: "Newsletter", description: "Subscribe", submissions: { ingestKey: "", schema: [] } },
    copyright: "© 2024",
    navbar: { items: [] },
    socialLinks: []
  }
}

function App() {
  const [siteData, setSiteData] = useState<any>(defaultSiteData)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!import.meta.env.VITE_BASEHUB_TOKEN) {
      console.warn("VITE_BASEHUB_TOKEN not found. Using default data.")
      return
    }

    const fetchSiteData = async () => {
      setLoading(true)
      try {
        const data = await basehub().query({
          site: {
            settings: {
              theme: themeFragment,
              logo: {
                dark: { url: true, alt: true, width: true, height: true },
                light: { url: true, alt: true, width: true, height: true }
              }
            },
            header: headerFragment,
            footer: footerFragment,
          },
        })
        setSiteData(data.site)
      } catch (error) {
        console.error("Failed to fetch site data:", error)
        setSiteData(defaultSiteData)
      } finally {
        setLoading(false)
      }
    }

    fetchSiteData()
  }, [])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-svh max-w-[100vw] bg-[--surface-primary] text-[--text-primary] dark:bg-[--dark-surface-primary] dark:text-[--dark-text-primary] font-sans">
      <Providers theme={siteData?.settings?.theme}>
        <main className="min-h-[calc(100svh-var(--header-height))]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/*" element={<HomePage />} />
          </Routes>
        </main>
      </Providers>
    </div>
  )
}

export default App
