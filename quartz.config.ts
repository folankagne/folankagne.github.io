import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import * as Component from "./quartz/components"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Folan Kagné",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "folankagne.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: { name: "EB Garamond", weights: [400, 500, 600], includeItalic: true },
        body: { name: "Spectral", weights: [300, 400, 600], includeItalic: true },
        code: "IBM Plex Mono",
      },
      colors: {
        // Warm cream/maroon "CV" palette, ported from _preview/Home.html
        lightMode: {
          light: "#f9f7f3",
          lightgray: "#d5cfc5",
          gray: "#8a8272",
          darkgray: "#444444",
          dark: "#1a1a1a",
          secondary: "#8b1a1a",
          tertiary: "#5a1010",
          highlight: "rgba(139, 26, 26, 0.1)",
          textHighlight: "#f0d99688",
        },
        darkMode: {
          light: "#141210",
          lightgray: "#2e2a26",
          gray: "#6b6358",
          darkgray: "#a09888",
          dark: "#e8e4dc",
          secondary: "#c97a5a",
          tertiary: "#e09070",
          highlight: "rgba(201, 122, 90, 0.13)",
          textHighlight: "#8a5a2c88",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.Unlisted(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "relative" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      // "research" and "marginalia" each have their own index.md as the
      // folder's actual page (no redirect, no duplicate URL) with a custom
      // pageBody instead of the default auto-generated listing — see the
      // two FolderPage instances below. Skipped here so the default
      // instance doesn't also try to write to the same output path.
      Plugin.FolderPage({ skipFolders: ["research", "marginalia"] }),
      // research/index.md's own hand-written, thematically-grouped body,
      // with no auto-listing appended (the grouping isn't chronological,
      // so an auto-listing couldn't reproduce it anyway).
      Plugin.FolderPage({
        onlyFolders: ["research"],
        pageBody: Component.StaticFolderContent(),
      }),
      // marginalia/index.md's intro paragraph + a custom year-grouped
      // archive listing (date, title, excerpt) instead of the default
      // flat file listing.
      Plugin.FolderPage({
        onlyFolders: ["marginalia"],
        pageBody: Component.MarginaliaArchive(),
      }),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Disabled: fetches a remote font file at build time, which fails in the
      // GitHub Actions runner's network sandbox.
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
