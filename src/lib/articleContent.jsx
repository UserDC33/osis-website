/**
 * Minimal article content parser.
 *
 * News content in `src/data/news.json` uses a tiny markdown subset:
 *   - paragraphs separated by blank lines
 *   - `**text**` for bold / sub-headings
 *   - `- item` lines for bullet lists
 *
 * The Tailwind typography plugin is not installed, so raw content must be
 * converted to real elements instead of being dumped into a `<p>`.
 */

/** Split `**bold**` runs into React-safe segments. */
function parseInline(text, keyPrefix) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g)
  return parts.filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${keyPrefix}-b${i}`}>{part.slice(2, -2)}</strong>
    }
    return <span key={`${keyPrefix}-t${i}`}>{part}</span>
  })
}

/**
 * Parse article content into blocks:
 *   { type: 'lead' | 'p' | 'h3' | 'ul', ... }
 */
export function parseArticleContent(content) {
  const blocks = []
  const rawBlocks = String(content || '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)

  rawBlocks.forEach((block, bi) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)

    // Bullet-list block: every line starts with "- " (or heading + list)
    const isList = lines.every((line) => /^[-*]\s+/.test(line))
    if (isList) {
      blocks.push({
        type: 'ul',
        key: `ul-${bi}`,
        items: lines.map((line, li) => parseInline(line.replace(/^[-*]\s+/, ''), `ul-${bi}-${li}`)),
      })
      return
    }

    // Heading + list combo: first line is **heading**, rest are - items
    const isHeadingList = lines.length >= 2 &&
      /^\*\*[^*]+\*\*$/.test(lines[0]) &&
      lines.slice(1).every((line) => /^[-*]\s+/.test(line))
    if (isHeadingList) {
      blocks.push({
        type: 'h3',
        key: `h3-${bi}`,
        text: lines[0].slice(2, -2),
      })
      blocks.push({
        type: 'ul',
        key: `ul-${bi}`,
        items: lines.slice(1).map((line, li) =>
          parseInline(line.replace(/^[-*]\s+/, ''), `ul-${bi}-${li}`)
        ),
      })
      return
    }

    // Heading block: a single line wrapped entirely in **
    if (lines.length === 1 && /^\*\*[^*]+\*\*$/.test(lines[0])) {
      blocks.push({
        type: 'h3',
        key: `h3-${bi}`,
        text: lines[0].slice(2, -2),
      })
      return
    }

    // Regular paragraph (may contain inline bold)
    blocks.push({
      type: blocks.length === 0 ? 'lead' : 'p',
      key: `p-${bi}`,
      content: parseInline(lines.join(' '), `p-${bi}`),
    })
  })

  return blocks
}

export default parseArticleContent
