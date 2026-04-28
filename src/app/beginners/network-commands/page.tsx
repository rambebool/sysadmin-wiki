"use client";

import { useState } from "react";
import { TerminalSquare, Copy, Check, Search } from "lucide-react";

interface Command {
  name: string;
  windows: string;
  linux: string;
  description: string;
  example: string;
  category: string;
}

const commands: Command[] = [
  {
    name: "Проверка связи",
    windows: "ping",
    linux: "ping",
    description: "Отправляет ICMP-пакеты для проверки доступности хоста и измерения задержки",
    example: "ping -c 4 google.com",
    category: "Диагностика",
  },
  {
    name: "Трассировка маршрута",
    windows: "tracert",
    linux: "traceroute",
    description: "Показывает маршрут пакетов до целевого хоста через все промежуточные узлы",
    example: "traceroute google.com",
    category: "Диагностика",
  },
  {
    name: "DNS-запрос",
    windows: "nslookup",
    linux: "nslookup / dig",
    description: "Выполняет DNS-запросы для получения IP-адресов, MX-записей и другой информации",
    example: "dig google.com MX",
    category: "DNS",
  },
  {
    name: "Конфигурация IP",
    windows: "ipconfig",
    linux: "ip addr / ifconfig",
    description: "Показывает текущие сетевые настройки: IP-адрес, маска, шлюз, MAC-адрес",
    example: "ip addr show",
    category: "Конфигурация",
  },
  {
    name: "Сетевые соединения",
    windows: "netstat",
    linux: "ss / netstat",
    description: "Показывает активные сетевые соединения, прослушиваемые порты и статистику",
    example: "ss -tulnp",
    category: "Мониторинг",
  },
  {
    name: "ARP-таблица",
    windows: "arp -a",
    linux: "arp -a / ip neigh",
    description: "Показывает соответствие IP-адресов и MAC-адресов в локальной сети",
    example: "ip neigh show",
    category: "Конфигурация",
  },
  {
    name: "Таблица маршрутизации",
    windows: "route print",
    linux: "ip route / route",
    description: "Показывает и управляет таблицей маршрутизации",
    example: "ip route show",
    category: "Конфигурация",
  },
  {
    name: "Информация о хосте",
    windows: "hostname",
    linux: "hostname / hostnamectl",
    description: "Показывает или устанавливает имя хоста",
    example: "hostnamectl set-hostname myserver",
    category: "Конфигурация",
  },
  {
    name: "Загрузка файлов",
    windows: "curl / Invoke-WebRequest",
    linux: "curl / wget",
    description: "Скачивает файлы и делает HTTP-запросы из командной строки",
    example: "curl -O https://example.com/file.tar.gz",
    category: "Утилиты",
  },
  {
    name: "Сканирование портов",
    windows: "nmap (отдельно)",
    linux: "nmap",
    description: "Сканирует открытые порты на хосте, определяет сервисы и ОС",
    example: "nmap -sV 192.168.1.1",
    category: "Безопасность",
  },
  {
    name: "Захват пакетов",
    windows: "Wireshark (GUI)",
    linux: "tcpdump",
    description: "Захватывает и анализирует сетевые пакеты в реальном времени",
    example: "tcpdump -i eth0 -n port 80",
    category: "Диагностика",
  },
  {
    name: "Проверка портов",
    windows: "telnet / Test-NetConnection",
    linux: "nc (netcat) / telnet",
    description: "Проверяет доступность конкретного порта на удалённом хосте",
    example: "nc -zv 192.168.1.1 22",
    category: "Диагностика",
  },
  {
    name: "Firewall",
    windows: "netsh advfirewall",
    linux: "iptables / nftables / ufw",
    description: "Управление правилами межсетевого экрана",
    example: "ufw allow 22/tcp",
    category: "Безопасность",
  },
  {
    name: "Управление сервисами",
    windows: "sc / services.msc",
    linux: "systemctl",
    description: "Запуск, остановка и управление системными сервисами",
    example: "systemctl restart nginx",
    category: "Управление",
  },
  {
    name: "Просмотр логов",
    windows: "eventvwr.msc",
    linux: "journalctl / tail",
    description: "Просмотр системных и сервисных логов для диагностики",
    example: "journalctl -u nginx --since today",
    category: "Мониторинг",
  },
  {
    name: "Мониторинг процессов",
    windows: "taskmgr / tasklist",
    linux: "top / htop / ps",
    description: "Показывает запущенные процессы, потребление CPU и памяти",
    example: "htop",
    category: "Мониторинг",
  },
];

const allCategories = ["Все", ...Array.from(new Set(commands.map((c) => c.category)))];

export default function NetworkCommandsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Все");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const filtered = commands.filter((cmd) => {
    const matchesSearch =
      !search ||
      cmd.name.toLowerCase().includes(search.toLowerCase()) ||
      cmd.description.toLowerCase().includes(search.toLowerCase()) ||
      cmd.windows.toLowerCase().includes(search.toLowerCase()) ||
      cmd.linux.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "Все" || cmd.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const copyExample = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <TerminalSquare size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Шпаргалка
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text">
            Сетевые команды
          </h1>
          <p className="max-w-3xl text-text-secondary">
            Основные команды для диагностики и управления сетью в Windows и
            Linux.
          </p>
        </div>

        {/* Search & Filter */}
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
              placeholder="Поиск команды..."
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

        {/* Commands Grid */}
        <div className="space-y-4">
          {filtered.map((cmd, idx) => (
            <div
              key={cmd.name}
              className="rounded-xl border border-card-border bg-card-bg p-5 transition-all hover:border-primary/30"
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-semibold text-text">{cmd.name}</h3>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {cmd.category}
                </span>
              </div>
              <p className="mb-4 text-sm text-text-secondary">
                {cmd.description}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-surface-alt p-3">
                  <span className="mb-1 block text-xs font-medium text-blue-400">
                    Windows
                  </span>
                  <code className="font-mono text-sm text-text">
                    {cmd.windows}
                  </code>
                </div>
                <div className="rounded-lg bg-surface-alt p-3">
                  <span className="mb-1 block text-xs font-medium text-emerald-400">
                    Linux
                  </span>
                  <code className="font-mono text-sm text-text">
                    {cmd.linux}
                  </code>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg bg-code-bg p-3">
                <code className="font-mono text-xs text-text-muted">
                  $ {cmd.example}
                </code>
                <button
                  onClick={() => copyExample(cmd.example, idx)}
                  className="ml-2 shrink-0 rounded-md p-1 text-text-muted transition-colors hover:text-primary"
                  title="Копировать"
                >
                  {copiedIdx === idx ? (
                    <Check size={14} className="text-success" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
            </div>
          ))}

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
