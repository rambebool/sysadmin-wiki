import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  FileText,
  Cable,
  Calculator,
  Wrench,
  TerminalSquare,
  Network,
  Shield,
  Server,
  ArrowRight,
  Zap,
  Users,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Для начинающих",
    description:
      "Интерактивные мини-приложения, гайды по витой паре, калькулятор подсетей и шпаргалки по командам",
    href: "/beginners",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: GraduationCap,
    title: "Курсы",
    description:
      "Структурированные курсы по компьютерным сетям, безопасности и серверному администрированию",
    href: "/courses",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: FileText,
    title: "Wiki",
    description:
      "База знаний с категориями: сети, операционные системы, виртуализация, оборудование",
    href: "/wiki",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
];

const tools = [
  {
    icon: Cable,
    title: "Витая пара",
    description: "Схемы обжимки T-568A/B",
    href: "/beginners/cable-crimping",
  },
  {
    icon: Calculator,
    title: "Калькулятор подсетей",
    description: "IP/CIDR расчёты",
    href: "/beginners/subnet-calculator",
  },
  {
    icon: Wrench,
    title: "Инструменты",
    description: "Справочник инструментов",
    href: "/beginners/tools",
  },
  {
    icon: TerminalSquare,
    title: "Сетевые команды",
    description: "Шпаргалка по командам",
    href: "/beginners/network-commands",
  },
];

const popularCourses = [
  {
    icon: Network,
    title: "Основы компьютерных сетей",
    lessons: 12,
    level: "Начальный",
    href: "/courses/networking-basics",
  },
  {
    icon: Shield,
    title: "Информационная безопасность",
    lessons: 8,
    level: "Средний",
    href: "/courses/security",
  },
  {
    icon: Server,
    title: "Серверное администрирование",
    lessons: 10,
    level: "Продвинутый",
    href: "/courses/servers",
  },
];

const stats = [
  { icon: FileText, value: "50+", label: "Статей" },
  { icon: GraduationCap, value: "3", label: "Курса" },
  { icon: Zap, value: "4", label: "Инструмента" },
  { icon: Users, value: "∞", label: "Знаний" },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-surface via-surface-alt to-surface px-4 py-16 sm:px-6 sm:py-24">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text-secondary">
            <Globe size={14} className="text-primary" />
            Открытый портал знаний
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Всё для{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              системного администратора
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-text-secondary">
            Статьи, интерактивные инструменты и курсы — от обжимки витой пары до
            настройки корпоративных сетей. Учись, практикуйся, расти
            профессионально.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/beginners"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
            >
              Начать обучение
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/wiki"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 font-medium text-text transition-colors hover:bg-surface-hover"
            >
              Открыть Wiki
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-surface-alt px-4 py-8 sm:px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon
                size={20}
                className="mx-auto mb-2 text-primary"
              />
              <div className="text-2xl font-bold text-text">{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Sections */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-text sm:text-3xl">
            Разделы портала
          </h2>
          <p className="mb-10 text-center text-text-secondary">
            Выберите интересующую вас тему
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="group rounded-2xl border border-card-border bg-card-bg p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${feature.bgColor}`}
                >
                  <feature.icon size={24} className={feature.color} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-text group-hover:text-primary">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Перейти <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mini-tools */}
      <section className="border-t border-border bg-surface-alt px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-text sm:text-3xl">
            Мини-приложения
          </h2>
          <p className="mb-10 text-center text-text-secondary">
            Интерактивные инструменты для повседневной работы
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex items-start gap-4 rounded-xl border border-card-border bg-card-bg p-4 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <tool.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-text group-hover:text-primary">
                    {tool.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-text-muted">
                    {tool.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-text sm:text-3xl">
            Популярные курсы
          </h2>
          <p className="mb-10 text-center text-text-secondary">
            Структурированное обучение от основ до продвинутых тем
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularCourses.map((course) => (
              <Link
                key={course.href}
                href={course.href}
                className="group overflow-hidden rounded-2xl border border-card-border bg-card-bg transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <course.icon
                    size={40}
                    className="text-primary transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-semibold text-text group-hover:text-primary">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-text-muted">
                    <span>{course.lessons} уроков</span>
                    <span>·</span>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      {course.level}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-text sm:text-3xl">
            Готовы начать?
          </h2>
          <p className="mb-8 text-text-secondary">
            Начните с раздела для начинающих или погрузитесь в курсы по
            компьютерным сетям
          </p>
          <Link
            href="/beginners"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Начать обучение
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
