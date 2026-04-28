"use client";

import { useState } from "react";
import {
  FileText,
  Search,
  Network,
  Monitor,
  HardDrive,
  Shield,
  Clock,
  Layers,
} from "lucide-react";

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
}

const articles: Article[] = [
  {
    slug: "osi-model",
    title: "Модель OSI: 7 уровней простыми словами",
    excerpt: "Подробный разбор каждого уровня модели OSI с примерами протоколов и оборудования. Как данные проходят от приложения до физического канала.",
    category: "Сети",
    date: "2024-12-15",
    readTime: "10 мин",
    tags: ["OSI", "TCP/IP", "теория"],
  },
  {
    slug: "tcp-vs-udp",
    title: "TCP vs UDP: когда что использовать",
    excerpt: "Сравнение протоколов TCP и UDP. Надёжность vs скорость, примеры использования, таблица портов основных сервисов.",
    category: "Сети",
    date: "2024-12-10",
    readTime: "7 мин",
    tags: ["TCP", "UDP", "протоколы"],
  },
  {
    slug: "dns-explained",
    title: "Как работает DNS: от запроса до ответа",
    excerpt: "Полный путь DNS-запроса: рекурсивные и итеративные запросы, кеширование, типы записей, настройка собственного DNS-сервера.",
    category: "Сети",
    date: "2024-11-28",
    readTime: "12 мин",
    tags: ["DNS", "BIND", "записи"],
  },
  {
    slug: "vlan-guide",
    title: "VLAN: настройка и применение",
    excerpt: "Что такое VLAN, зачем нужны виртуальные сети, настройка на коммутаторах, тегирование 802.1Q, inter-VLAN routing.",
    category: "Сети",
    date: "2024-11-20",
    readTime: "8 мин",
    tags: ["VLAN", "коммутация", "802.1Q"],
  },
  {
    slug: "linux-basics",
    title: "Основы Linux для сисадмина",
    excerpt: "Файловая система, основные команды, управление пользователями, права доступа, работа с пакетами.",
    category: "ОС и виртуализация",
    date: "2024-11-15",
    readTime: "15 мин",
    tags: ["Linux", "bash", "основы"],
  },
  {
    slug: "docker-intro",
    title: "Docker: первые шаги",
    excerpt: "Что такое контейнеры, установка Docker, основные команды, Dockerfile, docker-compose для начинающих.",
    category: "ОС и виртуализация",
    date: "2024-11-10",
    readTime: "12 мин",
    tags: ["Docker", "контейнеры", "DevOps"],
  },
  {
    slug: "vm-comparison",
    title: "Сравнение систем виртуализации",
    excerpt: "VirtualBox, VMware, Hyper-V, Proxmox, KVM — сравнение, плюсы и минусы, выбор для разных задач.",
    category: "ОС и виртуализация",
    date: "2024-10-25",
    readTime: "9 мин",
    tags: ["виртуализация", "VMware", "Proxmox"],
  },
  {
    slug: "firewall-iptables",
    title: "iptables: полное руководство",
    excerpt: "Таблицы, цепочки, правила. Настройка файервола на Linux от базовых до продвинутых конфигураций.",
    category: "Безопасность",
    date: "2024-10-20",
    readTime: "14 мин",
    tags: ["iptables", "firewall", "безопасность"],
  },
  {
    slug: "ssl-certificates",
    title: "SSL/TLS сертификаты: генерация и установка",
    excerpt: "Создание CSR, Let's Encrypt, самоподписанные сертификаты, настройка HTTPS на Nginx и Apache.",
    category: "Безопасность",
    date: "2024-10-15",
    readTime: "10 мин",
    tags: ["SSL", "TLS", "HTTPS", "Let's Encrypt"],
  },
  {
    slug: "raid-levels",
    title: "Уровни RAID: 0, 1, 5, 6, 10",
    excerpt: "Что такое RAID, как работают разные уровни, производительность, отказоустойчивость, рекомендации по выбору.",
    category: "Оборудование",
    date: "2024-10-05",
    readTime: "8 мин",
    tags: ["RAID", "диски", "отказоустойчивость"],
  },
  {
    slug: "ups-guide",
    title: "ИБП: выбор и настройка",
    excerpt: "Типы ИБП (offline, line-interactive, online), расчёт мощности, настройка NUT для автоматического отключения.",
    category: "Оборудование",
    date: "2024-09-28",
    readTime: "7 мин",
    tags: ["ИБП", "UPS", "питание"],
  },
  {
    slug: "backup-strategy",
    title: "Стратегия резервного копирования 3-2-1",
    excerpt: "Правило 3-2-1, инструменты для бэкапов (rsync, borgbackup, Bacula), автоматизация, проверка восстановления.",
    category: "Безопасность",
    date: "2024-09-20",
    readTime: "11 мин",
    tags: ["бэкап", "rsync", "borgbackup"],
  },
];

const categoryIcons: Record<string, React.ElementType> = {
  "Сети": Network,
  "ОС и виртуализация": Monitor,
  "Безопасность": Shield,
  "Оборудование": HardDrive,
};

const categoryColors: Record<string, string> = {
  "Сети": "text-blue-400 bg-blue-500/10",
  "ОС и виртуализация": "text-purple-400 bg-purple-500/10",
  "Безопасность": "text-red-400 bg-red-500/10",
  "Оборудование": "text-amber-400 bg-amber-500/10",
};

const allCategories = ["Все", ...Array.from(new Set(articles.map((a) => a.category)))];

export default function WikiPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Все");

  const filtered = articles.filter((article) => {
    const matchesSearch =
      !search ||
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory =
      activeCategory === "Все" || article.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryCounts = articles.reduce<Record<string, number>>((acc, a) => {
    acc[a.category] = (acc[a.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <FileText size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              База знаний
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text sm:text-4xl">
            Wiki
          </h1>
          <p className="max-w-3xl text-lg text-text-secondary">
            Статьи и руководства по всем аспектам системного
            администрирования.
          </p>
        </div>

        {/* Category Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Object.entries(categoryCounts).map(([cat, count]) => {
            const Icon = categoryIcons[cat] || Layers;
            const color = categoryColors[cat] || "text-gray-400 bg-gray-500/10";
            return (
              <button
                key={cat}
                onClick={() =>
                  setActiveCategory(activeCategory === cat ? "Все" : cat)
                }
                className={`rounded-xl border p-4 text-left transition-all ${
                  activeCategory === cat
                    ? "border-primary/30 bg-primary/5"
                    : "border-card-border bg-card-bg hover:border-primary/20"
                }`}
              >
                <div className={`mb-2 inline-flex rounded-lg p-2 ${color.split(" ")[1]}`}>
                  <Icon size={18} className={color.split(" ")[0]} />
                </div>
                <div className="text-lg font-bold text-text">{count}</div>
                <div className="text-xs text-text-muted">{cat}</div>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск статей..."
              className="w-full rounded-lg border border-border bg-surface-alt py-2.5 pl-9 pr-4 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white"
                    : "border border-border bg-surface-alt text-text-secondary hover:bg-surface-hover"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div className="space-y-4">
          {filtered.map((article) => {
            const Icon = categoryIcons[article.category] || FileText;
            const color = categoryColors[article.category] || "text-gray-400 bg-gray-500/10";
            return (
              <div
                key={article.slug}
                className="group rounded-xl border border-card-border bg-card-bg p-5 transition-all hover:border-primary/30"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`hidden shrink-0 rounded-lg p-2.5 sm:block ${color.split(" ")[1]}`}
                  >
                    <Icon size={20} className={color.split(" ")[0]} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-text group-hover:text-primary">
                        {article.title}
                      </h3>
                    </div>
                    <p className="mb-3 text-sm leading-relaxed text-text-secondary">
                      {article.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}
                      >
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-text-muted">
                        <Clock size={12} />
                        {article.readTime}
                      </span>
                      <span className="text-xs text-text-muted">
                        {new Date(article.date).toLocaleDateString("ru-RU")}
                      </span>
                      <div className="flex gap-1.5">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-surface-alt px-2 py-0.5 text-xs text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-text-muted">
              Ничего не найдено. Попробуйте изменить запрос.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
