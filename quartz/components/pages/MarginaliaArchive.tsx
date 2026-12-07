import { isUnlisted } from "../../plugins/transformers/unlisted"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { QuartzPluginData } from "../../plugins/vfile"
import { Date, getDate } from "../Date"
import { htmlToJsx } from "../../util/jsx"
import { resolveRelative, FullSlug } from "../../util/path"
import { trieFromAllFiles } from "../../util/ctx"
import { Root } from "hast"
import { ComponentChildren } from "preact"
import style from "../styles/marginaliaArchive.scss"

// Year-grouped archive listing, styled after the old Jekyll site's
// /year-archive/ page: title + date + tags + a short excerpt per entry,
// grouped under year headers, newest first.
const MarginaliaArchive: QuartzComponent = (props: QuartzComponentProps) => {
  const { tree, fileData, allFiles, cfg } = props

  const trie = (props.ctx.trie ??= trieFromAllFiles(allFiles))
  const folder = trie.findNode(fileData.slug!.split("/"))
  if (!folder) {
    return null
  }

  const entries: QuartzPluginData[] = folder.children
    .map((node) => node.data)
    .filter((data): data is QuartzPluginData => Boolean(data) && !isUnlisted(data))
    .sort((a, b) => {
      const da = getDate(cfg, a)
      const db = getDate(cfg, b)
      if (da && db) return db.getTime() - da.getTime()
      if (da && !db) return -1
      if (!da && db) return 1
      return (a.frontmatter?.title ?? "").localeCompare(b.frontmatter?.title ?? "")
    })

  const years: string[] = []
  const byYear = new Map<string, QuartzPluginData[]>()
  for (const entry of entries) {
    const d = getDate(cfg, entry)
    const year = d ? d.getFullYear().toString() : "Undated"
    if (!byYear.has(year)) {
      years.push(year)
      byYear.set(year, [])
    }
    byYear.get(year)!.push(entry)
  }

  const intro = (
    (tree as Root).children.length === 0 ? fileData.description : htmlToJsx(fileData.filePath!, tree)
  ) as ComponentChildren

  return (
    <div class="popover-hint">
      <article>{intro}</article>
      <div class="marginalia-archive">
        {years.map((year) => (
          <section class="marginalia-year">
            <h2 id={year.toLowerCase()} class="marginalia-year-title">
              {year}
            </h2>
            <ul class="marginalia-entries">
              {byYear.get(year)!.map((entry) => {
                const title = entry.frontmatter?.title ?? entry.slug
                const d = getDate(cfg, entry)
                return (
                  <li class="marginalia-entry">
                    <div class="marginalia-entry-meta">
                      {d && <Date date={d} locale={cfg.locale} />}
                    </div>
                    <div class="marginalia-entry-body">
                      <h3 class="marginalia-entry-title">
                        <a href={resolveRelative(fileData.slug!, entry.slug as FullSlug)} class="internal">
                          {title}
                        </a>
                      </h3>
                      {entry.description && (
                        <p class="marginalia-entry-excerpt">{entry.description}</p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

MarginaliaArchive.css = style
export default (() => MarginaliaArchive) satisfies QuartzComponentConstructor
