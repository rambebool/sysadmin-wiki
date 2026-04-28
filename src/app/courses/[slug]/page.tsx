import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Network,
  Shield,
  Server,
  BookOpen,
  Clock,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

interface Lesson {
  title: string;
  duration: string;
  description: string;
}

interface CourseData {
  title: string;
  description: string;
  icon: React.ElementType;
  level: string;
  levelColor: string;
  duration: string;
  lessons: Lesson[];
}

const coursesData: Record<string, CourseData> = {
  "networking-basics": {
    title: "Основы компьютерных сетей",
    description:
      "Полный курс по основам сетевых технологий. Вы узнаете, как устроены компьютерные сети, какие протоколы используются, и как настраивать базовые сетевые сервисы.",
    icon: Network,
    level: "Начальный",
    levelColor: "text-emerald-400 bg-emerald-500/10",
    duration: "~18 часов",
    lessons: [
      { title: "Введение в компьютерные сети", duration: "45 мин", description: "Что такое компьютерная сеть, типы сетей (LAN, WAN, MAN), топологии" },
      { title: "Модель OSI", duration: "1.5 часа", description: "Семь уровней модели OSI, инкапсуляция данных, взаимодействие уровней" },
      { title: "Стек протоколов TCP/IP", duration: "1.5 часа", description: "Четыре уровня TCP/IP, сравнение с OSI, основные протоколы каждого уровня" },
      { title: "IP-адресация", duration: "2 часа", description: "IPv4, классы адресов, частные и публичные адреса, CIDR-нотация" },
      { title: "Маски подсетей и подсети", duration: "2 часа", description: "Расчёт подсетей, VLSM, суммаризация маршрутов" },
      { title: "Протокол ARP", duration: "45 мин", description: "Разрешение адресов, ARP-таблица, GARP, ARP-спуфинг" },
      { title: "Протоколы TCP и UDP", duration: "1.5 часа", description: "Установление соединения (трёхстороннее рукопожатие), порты, надёжная доставка" },
      { title: "DNS — система доменных имён", duration: "1.5 часа", description: "Иерархия DNS, типы записей (A, AAAA, MX, CNAME, NS), рекурсивные и итеративные запросы" },
      { title: "DHCP", duration: "1 час", description: "Автоматическая настройка IP, процесс DORA, аренда адресов, DHCP relay" },
      { title: "Коммутация (Switching)", duration: "1.5 часа", description: "MAC-адреса, работа коммутатора, таблица MAC-адресов, STP" },
      { title: "VLAN", duration: "1.5 часа", description: "Виртуальные локальные сети, тегирование 802.1Q, транковые каналы, inter-VLAN routing" },
      { title: "Основы маршрутизации", duration: "2 часа", description: "Статическая и динамическая маршрутизация, RIP, OSPF (обзор), таблица маршрутизации" },
    ],
  },
  security: {
    title: "Информационная безопасность",
    description:
      "Курс по основам информационной безопасности для системных администраторов. Научитесь защищать инфраструктуру от основных угроз.",
    icon: Shield,
    level: "Средний",
    levelColor: "text-amber-400 bg-amber-500/10",
    duration: "~12 часов",
    lessons: [
      { title: "Введение в информационную безопасность", duration: "1 час", description: "CIA триада, классификация угроз, модель нарушителя" },
      { title: "Основы криптографии", duration: "1.5 часа", description: "Симметричное и асимметричное шифрование, хеширование, цифровые подписи" },
      { title: "SSL/TLS и сертификаты", duration: "1.5 часа", description: "Протокол TLS, PKI, создание CSR, Let's Encrypt" },
      { title: "Файерволы и фильтрация трафика", duration: "2 часа", description: "iptables, nftables, ufw, принципы построения правил" },
      { title: "VPN-технологии", duration: "2 часа", description: "IPSec, OpenVPN, WireGuard, site-to-site и remote access VPN" },
      { title: "IDS/IPS системы", duration: "1.5 часа", description: "Snort, Suricata, принципы обнаружения вторжений" },
      { title: "Аутентификация и авторизация", duration: "1 час", description: "LDAP, RADIUS, MFA, OAuth, SAML" },
      { title: "Hardening серверов", duration: "1.5 часа", description: "Чек-лист безопасности Linux, минимизация поверхности атаки, аудит" },
    ],
  },
  servers: {
    title: "Серверное администрирование",
    description:
      "Практический курс по администрированию Linux-серверов. От установки до продвинутых тем: контейнеризация, CI/CD и мониторинг.",
    icon: Server,
    level: "Продвинутый",
    levelColor: "text-red-400 bg-red-500/10",
    duration: "~15 часов",
    lessons: [
      { title: "Установка и первичная настройка Linux", duration: "1.5 часа", description: "Выбор дистрибутива, разметка дисков, базовая настройка" },
      { title: "Управление пользователями и правами", duration: "1.5 часа", description: "Пользователи, группы, chmod, chown, sudo, ACL" },
      { title: "Управление пакетами", duration: "1 час", description: "apt, yum/dnf, snap, репозитории, сборка из исходников" },
      { title: "Systemd и управление сервисами", duration: "1 час", description: "Unit-файлы, systemctl, journalctl, таймеры" },
      { title: "Веб-серверы: Nginx", duration: "2 часа", description: "Установка, виртуальные хосты, reverse proxy, балансировка нагрузки" },
      { title: "Базы данных", duration: "2 часа", description: "MySQL/MariaDB, PostgreSQL, установка, бэкапы, репликация" },
      { title: "Docker и контейнеризация", duration: "2 часа", description: "Образы, контейнеры, Dockerfile, docker-compose, сети и тома" },
      { title: "Автоматизация с Ansible", duration: "1.5 часа", description: "Инвентарь, playbooks, роли, автоматизация развёртывания" },
      { title: "Мониторинг: Prometheus + Grafana", duration: "1.5 часа", description: "Метрики, exporters, дашборды, алерты" },
      { title: "Бэкапы и восстановление", duration: "1 час", description: "Стратегии бэкапов, rsync, borgbackup, план восстановления" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(coursesData).map((slug) => ({ slug }));
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = coursesData[slug];

  if (!course) {
    notFound();
  }

  const Icon = course.icon;

  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back */}
        <Link
          href="/courses"
          className="mb-6 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Все курсы
        </Link>

        {/* Header */}
        <div className="mb-8 flex items-start gap-4">
          <div className="hidden rounded-xl bg-primary/10 p-4 sm:block">
            <Icon size={32} className="text-primary" />
          </div>
          <div>
            <div className="mb-2 flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text sm:text-3xl">
                {course.title}
              </h1>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-medium ${course.levelColor}`}
              >
                {course.level}
              </span>
            </div>
            <p className="mb-3 text-text-secondary">{course.description}</p>
            <div className="flex gap-4 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} />
                {course.lessons.length} уроков
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {course.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Lessons */}
        <div className="rounded-2xl border border-card-border bg-card-bg">
          <div className="border-b border-border p-5">
            <h2 className="text-lg font-semibold text-text">
              Программа курса
            </h2>
          </div>
          <div className="divide-y divide-border/50">
            {course.lessons.map((lesson, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 transition-colors hover:bg-surface-hover"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-medium text-text">{lesson.title}</h3>
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock size={12} />
                      {lesson.duration}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {lesson.description}
                  </p>
                </div>
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-border"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
