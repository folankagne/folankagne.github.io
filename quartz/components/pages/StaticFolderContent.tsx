import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { htmlToJsx } from "../../util/jsx"
import { Root } from "hast"
import { ComponentChildren } from "preact"

// A folder's own index.md rendered as-is, with no auto-generated file
// listing appended below it — for folders whose overview is already a
// complete, hand-written page (e.g. research/, grouped thematically
// rather than chronologically) rather than something an auto-listing
// could reproduce. Pairs with FolderPage's `onlyFolders` option.
const StaticFolderContent: QuartzComponent = (props: QuartzComponentProps) => {
  const { tree, fileData } = props

  const content = (
    (tree as Root).children.length === 0 ? fileData.description : htmlToJsx(fileData.filePath!, tree)
  ) as ComponentChildren

  return (
    <div class="popover-hint">
      <article>{content}</article>
    </div>
  )
}

export default (() => StaticFolderContent) satisfies QuartzComponentConstructor
