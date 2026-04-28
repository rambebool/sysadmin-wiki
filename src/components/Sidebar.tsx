"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Cable,
  Calculator,
  Wrench,
  TerminalSquare,
  GraduationCap,
  Network,
  Shield,
  Server,
  FileText,
  Layers,
  Monitor,
  HardDrive,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface NavSection {
  title: string;
  icon: React.ElementType;
  basePath: string;
  items: { href: string; label: string; icon: React.ElementType }[];
}

const sections: NavSection[] = [
  {
    title: "Для начинающих",
    icon: BookOpen,
    basePath: "/beginners",
    items: [
      { href: "/beginners", label: "Обзор", icon: BookOpen },
      { href: "/beginners/cable-crimping", label: "Витая пара", icon: Cable },
      {
        href: "/beginners/subnet-calculator",
        label: "Калькулятор подсетей",
        icon: Calculator,
      },
      { href: "/beginners/tools", label: "Инструменты", icon: Wrench },
      {
        href: "/beginners/network-commands",
        label: "Сетевые команды",
        icon: TerminalSquare,
      },
    ],
  },
  {
    title: "Курсы",
    icon: GraduationCap,
    basePath: "/courses",
    items: [
      { href: "/courses", label: "Все курсы", icon: GraduationCap },
      { href: "/courses/networking-basics", label: "Основы сетей", icon: Network },
      { href: "/courses/security", label: "Безопасность", icon: Shield },
      { href: "/courses/servers", label: "Серверы", icon: Server },
    ],
  },
  {
    title: "Wiki",
    icon: FileText,
    basePath: "/wiki",
    items: [
      { href: "/wiki", label: "Все статьи", icon: FileText },
      { href: "/wiki#networking", label: "Сети", icon: Layers },
      { href: "/wiki#os", label: "ОС и виртуализация", icon: Monitor },
      { href: "/wiki#hardware", label: "Оборудование", icon: HardDrive },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    sections.forEach((s) => {
      initial[s.basePath] = true;
    });
    return initial;
  });

  const toggleSection = (basePath: string) => {
    setOpenSections((prev) => ({ ...prev, [basePath]: !prev[basePath] }));
  };

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-sidebar-bg lg:block">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4">
        {sections.map((section) => (
          <div key={section.basePath} className="mb-4">
            <button
              onClick={() => toggleSection(section.basePath)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted transition-colors hover:text-text-secondary"
            >
              <div className="flex items-center gap-2">
                <section.icon size={14} />
                {section.title}
              </div>
              {openSections[section.basePath] ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
            </button>

            {openSections[section.basePath] && (
              <div className="mt-1 space-y-0.5 animate-fade-in">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-primary/10 font-medium text-primary"
                          : "text-text-secondary hover:bg-sidebar-hover hover:text-text"
                      }`}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
