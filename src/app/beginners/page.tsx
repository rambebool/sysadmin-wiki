import Link from "next/link";
import {
  Cable,
  Calculator,
  Wrench,
  TerminalSquare,
  ArrowRight,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const tools = [
  {
    icon: Cable,
    title: "Витая пара и обжимка",
    description:
      "Интерактивная схема стандартов T-568A и T-568B, типы кабелей (прямой, кроссовер), категории витой пары от Cat5 до Cat8",
    href: "/beginners/cable-crimping",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Calculator,
    title: "Калькулятор подсетей",
    description:
      "Рассчитывайте маски подсетей, диапазоны IP-адресов, широковещательные адреса и количество хостов в подсети",
    href: "/beginners/subnet-calculator",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
  },
  {
    icon: Wrench,
    title: "Инструменты сисадмина",
    description:
      "Справочник по физическим и программным инструментам: кримперы, тестеры кабелей, мультиметры, стрипперы и многое другое",
    href: "/beginners/tools",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: TerminalSquare,
    title: "Сетевые команды",
    description:
      "Шпаргалка по основным командам: ping, traceroute, nslookup, netstat, ipconfig/ifconfig, arp и другим",
    href: "/beginners/network-commands",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
  },
];

const tips = [
  "Всегда маркируйте кабели и патч-панели — это сэкономит часы работы в будущем",
  "Ведите документацию сети с первого дня — схемы, IP-адреса, пароли (в менеджере паролей!)",
  "Изучите основы TCP/IP прежде чем переходить к более сложным темам",
  "Практикуйтесь на виртуальных машинах — создайте свою лабораторию",
  "Научитесь работать с командной строкой — это основной инструмент сисадмина",
];

export default function BeginnersPage() {
  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <BookOpen size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Для начинающих
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text sm:text-4xl">
            Первые шаги в системном администрировании
          </h1>
          <p className="max-w-3xl text-lg text-text-secondary">
            Здесь собраны интерактивные инструменты и справочные материалы,
            которые помогут вам освоить базовые навыки системного
            администратора.
          </p>
        </div>

        {/* Tool Cards */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group rounded-2xl border border-card-border bg-card-bg p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div
                className={`mb-4 inline-flex rounded-xl p-3 ${tool.bgColor}`}
              >
                <tool.icon size={24} className={tool.color} />
              </div>
              <h2 className="mb-2 text-lg font-semibold text-text group-hover:text-primary">
                {tool.title}
              </h2>
              <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                {tool.description}
              </p>
              <div className="flex items-center gap-1 text-sm font-medium text-primary">
                Открыть <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>

        {/* Tips */}
        <div className="rounded-2xl border border-card-border bg-card-bg p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-warning/10 p-2.5">
              <Lightbulb size={22} className="text-warning" />
            </div>
            <h2 className="text-xl font-semibold text-text">
              Советы начинающим
            </h2>
          </div>

          <ul className="space-y-3">
            {tips.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-text-secondary"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
