import { Compass, Landmark, Map, ShieldCheck } from 'lucide-react'
import { ChatPanel } from '@/components/chat/ChatPanel'
import { Photo } from '@/components/ui/Photo'
import { useChat } from '@/context/ChatContext'
import { usePageTitle } from '@/lib/usePageTitle'

const abilities = [
  { icon: Compass, title: 'Бағыт ұсынады', prompt: 'Жазда қайда барған дұрыс?' },
  { icon: Map, title: 'Маршрут құрады', prompt: '3 күнге маршрут құрып бер' },
  { icon: Landmark, title: 'Көрікті жерді таныстырады', prompt: 'Түркістан туралы айтып бер' },
  { icon: ShieldCheck, title: 'Сапарға дайындайды', prompt: 'Сапарда қауіпсіздік үшін не білу керек?' },
]

export default function GuidePage() {
  usePageTitle('AI Guide')
  const { send, isLoading, mode } = useChat()
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Photo id="guide" eager sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/92 via-ink/75 to-ink/40" />
      <div className="shell grid gap-10 pt-28 pb-24 lg:min-h-dvh lg:grid-cols-[1fr_30rem] lg:items-center lg:gap-16 lg:pt-32 lg:pb-16">
        <div>
          <h1 className="text-[clamp(2.7rem,5.6vw,5.25rem)] leading-[0.97] font-extrabold tracking-[-0.022em]">Қазақстан бойынша жеке гидіңіз</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">Сұрағыңызды қазақша, орысша немесе ағылшынша жазыңыз. Көмекші бағыт таңдап, күндерге бөлінген жоспар құрып береді.</p>
          <ul className="mt-9 hidden max-w-xl gap-3 sm:grid sm:grid-cols-2">
            {abilities.map(({ icon: Icon, title, prompt }) => (
              <li key={title}>
                <button type="button" disabled={isLoading} onClick={() => send(prompt)} className="group h-full w-full rounded-3xl bg-white/12 p-5 text-left ring-1 ring-white/20 backdrop-blur-md transition-colors enabled:hover:bg-lime enabled:hover:text-ink disabled:opacity-60">
                  <Icon className="size-6 text-lime transition-colors group-enabled:group-hover:text-ink" aria-hidden />
                  <span className="mt-3 block font-semibold">{title}</span>
                  <span className="mt-1 block text-sm opacity-80">«{prompt}»</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-xl text-sm leading-relaxed text-white/70">
            {mode === 'live' ? 'AI қателесуі мүмкін: баға, кесте мен виза ережесін ресми дереккөзден тексеріңіз.' : 'Қазір демо режим қосулы: жауаптар сайттың өз дерекқорынан алынады және қазақша беріледі.'}
          </p>
        </div>
        <ChatPanel className="h-[36rem] max-h-[80dvh] lg:h-[42rem]" />
      </div>
    </section>
  )
}
