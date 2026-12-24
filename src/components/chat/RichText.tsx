/** Чат жауабының қарапайым пішімі: **қалың** және «- » тізімі. HTML ешқашан енгізілмейді. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong> : part,
  )
}

export function RichText({ text }: { text: string }) {
  const blocks: { list: boolean; lines: string[] }[] = []
  for (const line of text.split('\n')) {
    if (!line.trim()) {
      blocks.push({ list: false, lines: [] })
      continue
    }
    const list = /^\s*[-•]\s/.test(line)
    const last = blocks.at(-1)
    if (last && last.lines.length > 0 && last.list === list) last.lines.push(line)
    else blocks.push({ list, lines: [line] })
  }
  return (
    <div className="space-y-2.5">
      {blocks.filter((b) => b.lines.length > 0).map((block, i) =>
        block.list ? (
          <ul key={i} className="space-y-1.5">
            {block.lines.map((l, k) => (
              <li key={k} className="relative pl-4 before:absolute before:top-[0.62em] before:left-0 before:size-1.5 before:rounded-full before:bg-forest/60">
                {inline(l.replace(/^\s*[-•]\s/, ''))}
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>{block.lines.map((l, k) => <span key={k} className="block">{inline(l)}</span>)}</p>
        ),
      )}
    </div>
  )
}
