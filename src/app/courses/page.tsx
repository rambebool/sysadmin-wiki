import Link from "next/link";
import {
  GraduationCap,
  Network,
  Shield,
  Server,
  Clock,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const courses = [
  {
    slug: "networking-basics",
    title: "Основы компьютерных сетей",
    description:
      "Полный курс по основам сетевых технологий: от модели OSI до настройки маршрутизации. Узнайте, как работает интернет и корпоративные сети.",
    icon: Network,
    lessons: 12,
    duration: "~18 часов",
    level: "Начальный",
    levelColor: "text-emerald-400 bg-emerald-500/10",
    topics: [
      "Модель OSI и TCP/IP",
      "IP-адресация и маски подсетей",
      "Протоколы TCP, UDP, ICMP",
      "DNS, DHCP, ARP",
      "Коммутация и маршрутизация",
      "VLAN и транки",
    ],
  },
  {
    slug: "security",
    title: "Информационная безопасность",
    description:
      "Основы информационной безопасности для системных администраторов. Файерволы, VPN, шифрование и защита от основных угроз.",
    icon: Shield,
    lessons: 8,
    duration: "~12 часов",
    level: "Средний",
    levelColor: "text-amber-400 bg-amber-500/10",
    topics: [
      "Основы криптографии",
      "Файерволы и IDS/IPS",
      "VPN (IPSec, OpenVPN, WireGuard)",
      "SSL/TLS и сертификаты",
      "Аутентификация и авторизация",
      "Hardening серверов",
    ],
  },
  {
    slug: "servers",
    title: "Серверное администрирование",
    description:
      "Практический курс по администрированию Linux-серверов. Установка, настройка сервисов, мониторинг и автоматизация.",
    icon: Server,
    lessons: 10,
    duration: "~15 часов",
    level: "Продвинутый",
    levelColor: "text-red-400 bg-red-500/10",
    topics: [
      "Установка и настройка Linux",
      "Веб-серверы (Nginx, Apache)",
      "Базы данных (MySQL, PostgreSQL)",
      "Docker и контейнеризация",
      "CI/CD и автоматизация",
      "Мониторинг и логирование",
    ],
  },
];

export default function CoursesPage() {
  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <GraduationCap size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Обучение
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text sm:text-4xl">
            Курсы
          </h1>
          <p className="max-w-3xl text-lg text-text-secondary">
            Структурированные курсы для системных администраторов всех уровней.
            От основ сетей до продвинутого серверного администрирования.
          </p>
        </div>

        {/* Course Cards */}
        <div className="space-y-6">
          {courses.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group block overflow-hidden rounded-2xl border border-card-border bg-card-bg transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Icon Area */}
                <div className="flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-8 lg:w-48">
                  <course.icon
                    size={48}
                    className="text-primary transition-transform group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold text-text group-hover:text-primary">
                      {course.title}
                    </h2>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-medium ${course.levelColor}`}
                    >
                      {course.level}
                    </span>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                    {course.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-4 text-sm text-text-muted">
                    <div className="flex items-center gap-1.5">
                      <BookOpen size={14} />
                      {course.lessons} уроков
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {course.duration}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg bg-surface-alt px-2.5 py-1 text-xs text-text-muted"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Открыть курс <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
