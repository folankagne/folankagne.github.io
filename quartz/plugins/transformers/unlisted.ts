import { QuartzTransformerPlugin } from "../types"
import { FullSlug } from "../../util/path"
import { QuartzPluginData } from "../vfile"

/**
 * Pages « non listées » (ajout local, décembre 2026).
 *
 * Dans l'en-tête d'une note :
 *
 *   unlisted: true
 *   lien-secret: notes/xxxx-titre-court
 *
 * - `unlisted: true` : la page est servie à l'adresse `lien-secret`, avec une
 *   balise `noindex`, et elle est retirée des listes du site (pages de dossier,
 *   pages de tags, recherche, explorateur, graphe, sitemap.xml, flux RSS,
 *   rétroliens).
 * - `unlisted: false` (ou ligne retirée) : la page reprend son adresse normale,
 *   selon son dossier (par exemple `marginalia/...`), apparaît dans les listes,
 *   et `lien-secret` devient une redirection vers elle : les liens déjà
 *   partagés continuent de fonctionner.
 */
export function isUnlisted(data: QuartzPluginData | undefined): boolean {
  return data?.frontmatter?.unlisted === true
}

export const Unlisted: QuartzTransformerPlugin = () => ({
  name: "Unlisted",
  markdownPlugins(ctx) {
    return [
      () => (_tree, file) => {
        const secret = file.data.frontmatter?.["lien-secret"]
        if (secret == null || String(secret).trim() === "") return
        const secretSlug = String(secret).trim().replace(/^\/+|\/+$/g, "") as FullSlug

        if (isUnlisted(file.data)) {
          file.data.slug = secretSlug
        } else {
          file.data.aliases = [...(file.data.aliases ?? []), secretSlug]
        }
        ctx.allSlugs.push(secretSlug)
      },
    ]
  },
})
