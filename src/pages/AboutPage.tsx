"use client"

import { useEffect, useState } from "react"
import { basehub } from "basehub"
import { pageFragment } from "../../lib/basehub/fragments"
import { Sections } from "../components/sections"

export function AboutPage() {
  const [pageData, setPageData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const data = await basehub().query({
          page: {
            __args: {
              filter: {
                _sys_slug: {
                  eq: "about",
                },
              },
            },
            items: {
              first: 1,
              ...pageFragment,
            },
          },
        })
        setPageData(data.page.items[0])
      } catch (error) {
        console.error("Failed to fetch about page data:", error)
        // Fallback content for about page
        setPageData({
          sections: [
            {
              _type: "hero",
              title: "About Me",
              subtitle: "Passionate designer creating beautiful digital experiences",
            },
          ],
        })
      } finally {
        setLoading(false)
      }
    }

    fetchPageData()
  }, [])

  if (loading) {
    return <div className="flex items-center justify-center min-h-[50vh]">Loading...</div>
  }

  return <Sections sections={pageData?.sections || []} />
}
