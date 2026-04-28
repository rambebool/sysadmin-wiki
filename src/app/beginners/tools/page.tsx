import { Wrench, Cable, Cpu, Monitor, HardDrive, Wifi, Shield } from "lucide-react";

interface Tool {
  name: string;
  description: string;
  usage: string;
  category: string;
}

const physicalTools: Tool[] = [
  {
    name: "Кримпер (обжимной инструмент)",
    description: "Инструмент для обжимки коннекторов RJ-45/RJ-11 на витую пару",
    usage: "Вставьте кабель с коннектором в соответствующий разъём и сожмите ручки до щелчка",
    category: "Кабельные работы",
  },
  {
    name: "Стриппер (инструмент для зачистки)",
    description: "Снимает внешнюю изоляцию кабеля, не повреждая внутренние проводники",
    usage: "Вставьте кабель, поверните инструмент на 360° и снимите оболочку",
    category: "Кабельные работы",
  },
  {
    name: "Кабельный тестер",
    description: "Проверяет правильность обжимки и целостность всех 8 проводников в кабеле",
    usage: "Подключите оба конца кабеля к основному блоку и удалённому модулю, запустите тест",
    category: "Кабельные работы",
  },
  {
    name: "Тонер (кабельный трассировщик)",
    description: "Находит нужный кабель в пучке проводов — генератор посылает сигнал, щуп его обнаруживает",
    usage: "Подключите генератор к одному концу кабеля, ведите щупом вдоль кабельной трассы",
    category: "Кабельные работы",
  },
  {
    name: "Инструмент для заделки (Punch-down)",
    description: "Заделывает провода в патч-панели и розетки типа Keystone/110",
    usage: "Вставьте провод в разъём и нажмите инструментом — он обрежет лишнее и зафиксирует контакт",
    category: "Кабельные работы",
  },
  {
    name: "Мультиметр",
    description: "Измеряет напряжение, ток, сопротивление. Незаменим для диагностики электропитания",
    usage: "Выберите режим измерения, подключите щупы к проверяемой цепи",
    category: "Диагностика",
  },
  {
    name: "Отвёртки (крестовые и шлицевые)",
    description: "Набор отвёрток разных размеров для работы с корпусами серверов и оборудованием",
    usage: "Используйте правильный размер, чтобы не сорвать шлицы",
    category: "Общие",
  },
  {
    name: "Антистатический браслет",
    description: "Защищает электронные компоненты от повреждения статическим электричеством",
    usage: "Наденьте на запястье и подключите к заземлению перед работой с электроникой",
    category: "Общие",
  },
];

const softwareTools: Tool[] = [
  {
    name: "Wireshark",
    description: "Анализатор сетевого трафика с графическим интерфейсом. Перехватывает и анализирует пакеты в реальном времени",
    usage: "Выберите сетевой интерфейс, запустите захват, используйте фильтры для анализа",
    category: "Сетевая диагностика",
  },
  {
    name: "PuTTY / SSH-клиент",
    description: "Клиент для удалённого подключения по SSH, Telnet, Serial. На Linux/Mac — встроенный ssh",
    usage: "ssh user@hostname или используйте PuTTY на Windows",
    category: "Удалённый доступ",
  },
  {
    name: "Nmap",
    description: "Сканер портов и сетевой разведки. Определяет открытые порты, сервисы и ОС",
    usage: "nmap -sV 192.168.1.0/24 — сканирование подсети с определением сервисов",
    category: "Сетевая диагностика",
  },
  {
    name: "Zabbix / Nagios / Prometheus",
    description: "Системы мониторинга серверов и сетевого оборудования. Алерты, графики, дашборды",
    usage: "Установите сервер мониторинга и разверните агенты на наблюдаемых узлах",
    category: "Мониторинг",
  },
  {
    name: "Ansible / Puppet / Chef",
    description: "Системы управления конфигурацией. Автоматизируют настройку серверов",
    usage: "Опишите желаемое состояние в YAML/DSL, запустите применение на группу серверов",
    category: "Автоматизация",
  },
  {
    name: "VirtualBox / VMware / Proxmox",
    description: "Платформы виртуализации для создания виртуальных машин и тестовых сред",
    usage: "Создайте VM, установите ОС, настройте сеть — идеально для лабораторных работ",
    category: "Виртуализация",
  },
  {
    name: "FileZilla / WinSCP",
    description: "Клиенты для передачи файлов по FTP/SFTP/SCP между локальной машиной и сервером",
    usage: "Подключитесь к серверу и перетаскивайте файлы между панелями",
    category: "Файловый обмен",
  },
  {
    name: "KeePass / Bitwarden",
    description: "Менеджеры паролей для безопасного хранения учётных данных оборудования и сервисов",
    usage: "Создайте базу данных, добавляйте записи с логинами и паролями",
    category: "Безопасность",
  },
];

const categoryIcons: Record<string, React.ElementType> = {
  "Кабельные работы": Cable,
  "Диагностика": Monitor,
  "Общие": Wrench,
  "Сетевая диагностика": Wifi,
  "Удалённый доступ": Monitor,
  "Мониторинг": Cpu,
  "Автоматизация": HardDrive,
  "Виртуализация": HardDrive,
  "Файловый обмен": HardDrive,
  "Безопасность": Shield,
};

function ToolCard({ tool }: { tool: Tool }) {
  const Icon = categoryIcons[tool.category] || Wrench;
  return (
    <div className="rounded-xl border border-card-border bg-card-bg p-5 transition-all hover:border-primary/30 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between">
        <h3 className="font-semibold text-text">{tool.name}</h3>
        <span className="ml-2 shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
          {tool.category}
        </span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-text-secondary">
        {tool.description}
      </p>
      <div className="flex items-start gap-2 rounded-lg bg-surface-alt p-3">
        <Icon size={14} className="mt-0.5 shrink-0 text-text-muted" />
        <p className="text-xs text-text-muted">{tool.usage}</p>
      </div>
    </div>
  );
}

export default function ToolsPage() {
  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Wrench size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Справочник
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text">
            Инструменты системного администратора
          </h1>
          <p className="max-w-3xl text-text-secondary">
            Подборка физических и программных инструментов, которые должен
            знать каждый сисадмин.
          </p>
        </div>

        {/* Physical Tools */}
        <div className="mb-10">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-text">
            <Cable size={22} className="text-primary" />
            Физические инструменты
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {physicalTools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </div>

        {/* Software Tools */}
        <div>
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-text">
            <Monitor size={22} className="text-primary" />
            Программные инструменты
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {softwareTools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
