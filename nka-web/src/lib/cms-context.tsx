"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { useLocale } from "./i18n"
import { fetchPage } from "./cms"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CmsPageContext = createContext<any>(null)

export function CmsPageProvider({ slug, children }: { slug: string; children: ReactNode }) {
  const { locale } = useLocale()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pageData, setPageData] = useState<any>(null)

  useEffect(() => {
    fetchPage(slug, locale).then(setPageData)
  }, [slug, locale])

  return (
    <CmsPageContext.Provider value={pageData}>
      {children}
    </CmsPageContext.Provider>
  )
}

export function useCmsPage() {
  return useContext(CmsPageContext)
}

// Helper to find a specific block by type from the page layout
export function useCmsBlock(blockType: string) {
  const page = useCmsPage()
  if (!page?.layout) return null
  return page.layout.find((b: { blockType: string }) => b.blockType === blockType) || null
}
