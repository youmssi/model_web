declare module "*.mdx" {
  import type { MDXProps } from "mdx/types"

  const MDXContent: (props: MDXProps) => React.JSX.Element
  export default MDXContent

  /** Injected by remark-mdx-frontmatter from the file's YAML frontmatter. */
  export const frontmatter: Record<string, unknown>
}
