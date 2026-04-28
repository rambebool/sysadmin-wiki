import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-alt">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <Terminal size={16} />
              </div>
              <span className="font-bold text-text">
                SysAdmin<span className="text-primary">Wiki</span>
              </span>
            </div>
            <p className="text-sm text-text-secondary">
              Портал знаний для системных администраторов. Статьи, курсы и
              инструменты для профессионального роста.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Разделы
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/beginners"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Для начинающих
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Курсы
                </Link>
              </li>
              <li>
                <Link
                  href="/wiki"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Wiki
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Инструменты
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/beginners/subnet-calculator"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Калькулятор подсетей
                </Link>
              </li>
              <li>
                <Link
                  href="/beginners/cable-crimping"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Витая пара
                </Link>
              </li>
              <li>
                <Link
                  href="/beginners/network-commands"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Сетевые команды
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Курсы
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/courses/networking-basics"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Основы сетей
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/security"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Безопасность
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/servers"
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  Серверы
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-text-muted">
          &copy; {new Date().getFullYear()} SysAdminWiki. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
