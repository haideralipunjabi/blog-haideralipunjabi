import rehypePrism from 'rehype-prism-plus'
import Markdown from 'react-markdown'
const getContents = async (repo, file, lang, showLineNumbers, subLines) => {
  // The raw host is not subject to the GitHub API's limit of 60 anonymous requests per hour
  const url = `https://raw.githubusercontent.com/${repo}/HEAD/${file}`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Could not load ${url}: ${response.status} ${response.statusText}`)
  }
  let text = await response.text()
  let start = 1
  let end = -1
  if (subLines) {
    const array = text.split('\n')
    start = subLines.split('-')[0]
    end = subLines.split('-')[1]
    const subArray = array.slice(start - 1, end)
    text = subArray.join('\n')
  }
  return '```' + lang + (showLineNumbers ? ` showLineNumbers=${start}` : '') + '\n' + text + '```'
}
const Github = async ({
  repo,
  file,
  lang,
  showLineNumbers = false,
  subLines,
}: {
  repo: string
  file: string
  lang: string
  showLineNumbers: boolean
  subLines?: string
}) => (
  <Markdown rehypePlugins={[rehypePrism]}>
    {await getContents(repo, file, lang, showLineNumbers, subLines)}
  </Markdown>
)

export default Github
