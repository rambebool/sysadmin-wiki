"use client";

import { useState } from "react";
import { Cable, Info, CheckCircle2 } from "lucide-react";

const T568A = [
  { pin: 1, color: "Бело-зелёный", pair: "Пара 3", hex: "#a8d8a8", stripe: "#4caf50" },
  { pin: 2, color: "Зелёный", pair: "Пара 3", hex: "#4caf50", stripe: null },
  { pin: 3, color: "Бело-оранжевый", pair: "Пара 2", hex: "#ffcc80", stripe: "#ff9800" },
  { pin: 4, color: "Синий", pair: "Пара 1", hex: "#2196f3", stripe: null },
  { pin: 5, color: "Бело-синий", pair: "Пара 1", hex: "#bbdefb", stripe: "#2196f3" },
  { pin: 6, color: "Оранжевый", pair: "Пара 2", hex: "#ff9800", stripe: null },
  { pin: 7, color: "Бело-коричневый", pair: "Пара 4", hex: "#d7ccc8", stripe: "#795548" },
  { pin: 8, color: "Коричневый", pair: "Пара 4", hex: "#795548", stripe: null },
];

const T568B = [
  { pin: 1, color: "Бело-оранжевый", pair: "Пара 2", hex: "#ffcc80", stripe: "#ff9800" },
  { pin: 2, color: "Оранжевый", pair: "Пара 2", hex: "#ff9800", stripe: null },
  { pin: 3, color: "Бело-зелёный", pair: "Пара 3", hex: "#a8d8a8", stripe: "#4caf50" },
  { pin: 4, color: "Синий", pair: "Пара 1", hex: "#2196f3", stripe: null },
  { pin: 5, color: "Бело-синий", pair: "Пара 1", hex: "#bbdefb", stripe: "#2196f3" },
  { pin: 6, color: "Зелёный", pair: "Пара 3", hex: "#4caf50", stripe: null },
  { pin: 7, color: "Бело-коричневый", pair: "Пара 4", hex: "#d7ccc8", stripe: "#795548" },
  { pin: 8, color: "Коричневый", pair: "Пара 4", hex: "#795548", stripe: null },
];

const categories = [
  { name: "Cat5", speed: "100 Мбит/с", freq: "100 МГц", use: "Устаревший, для телефонии" },
  { name: "Cat5e", speed: "1 Гбит/с", freq: "100 МГц", use: "Самый распространённый" },
  { name: "Cat6", speed: "10 Гбит/с*", freq: "250 МГц", use: "Офисы, дата-центры" },
  { name: "Cat6a", speed: "10 Гбит/с", freq: "500 МГц", use: "До 100м на 10G" },
  { name: "Cat7", speed: "10 Гбит/с", freq: "600 МГц", use: "Экранированный (STP)" },
  { name: "Cat8", speed: "25/40 Гбит/с", freq: "2000 МГц", use: "Дата-центры, до 30м" },
];

const steps = [
  "Отмерьте нужную длину кабеля и отрежьте",
  "Снимите внешнюю оболочку на 2-3 см с помощью стриппера",
  "Расплетите и выпрямите провода",
  "Расположите провода по схеме (T-568A или T-568B)",
  "Обрежьте провода ровно, оставив ~12-14 мм",
  "Вставьте провода в коннектор RJ-45 до упора",
  "Обожмите коннектор кримпером",
  "Проверьте соединение тестером кабелей",
];

export default function CableCrimpingPage() {
  const [activeStandard, setActiveStandard] = useState<"A" | "B">("B");
  const [hoveredPin, setHoveredPin] = useState<number | null>(null);

  const wires = activeStandard === "A" ? T568A : T568B;

  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Cable size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Витая пара
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text">
            Обжимка витой пары
          </h1>
          <p className="max-w-3xl text-text-secondary">
            Стандарты распиновки RJ-45, категории кабелей и пошаговая
            инструкция по обжимке. Наведите на провод для подробностей.
          </p>
        </div>

        {/* Standard Selector */}
        <div className="mb-8 flex gap-3">
          <button
            onClick={() => setActiveStandard("A")}
            className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
              activeStandard === "A"
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "border border-border bg-surface-alt text-text-secondary hover:bg-surface-hover"
            }`}
          >
            T-568A
          </button>
          <button
            onClick={() => setActiveStandard("B")}
            className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
              activeStandard === "B"
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "border border-border bg-surface-alt text-text-secondary hover:bg-surface-hover"
            }`}
          >
            T-568B (рекомендуется)
          </button>
        </div>

        {/* Wire Diagram */}
        <div className="mb-8 rounded-2xl border border-card-border bg-card-bg p-6">
          <h2 className="mb-4 text-lg font-semibold text-text">
            Схема распиновки T-568{activeStandard}
          </h2>

          {/* RJ-45 Connector Visual */}
          <div className="mb-6 flex justify-center">
            <div className="rounded-xl bg-surface-alt p-6">
              <div className="mb-2 text-center text-xs font-medium text-text-muted">
                Коннектор RJ-45 (вид спереди, защёлка снизу)
              </div>
              <div className="flex gap-1 rounded-t-lg border-2 border-b-0 border-border px-2 pt-3 pb-1">
                {wires.map((wire) => (
                  <div
                    key={wire.pin}
                    onMouseEnter={() => setHoveredPin(wire.pin)}
                    onMouseLeave={() => setHoveredPin(null)}
                    className="group relative flex cursor-pointer flex-col items-center"
                  >
                    <div
                      className="h-16 w-6 rounded-t-sm border border-white/20 transition-transform hover:scale-110 sm:w-8"
                      style={{
                        background: wire.stripe
                          ? `repeating-linear-gradient(0deg, ${wire.hex} 0px, ${wire.hex} 3px, ${wire.stripe} 3px, ${wire.stripe} 6px)`
                          : wire.hex,
                      }}
                    />
                    <span className="mt-1 text-xs font-bold text-text-muted">
                      {wire.pin}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-3 rounded-b-lg border-2 border-t-0 border-border bg-surface-hover" />
            </div>
          </div>

          {/* Wire Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-3 py-2 font-semibold text-text-muted">Пин</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Цвет</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Пара</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Провод</th>
                </tr>
              </thead>
              <tbody>
                {wires.map((wire) => (
                  <tr
                    key={wire.pin}
                    onMouseEnter={() => setHoveredPin(wire.pin)}
                    onMouseLeave={() => setHoveredPin(null)}
                    className={`border-b border-border/50 transition-colors ${
                      hoveredPin === wire.pin ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="px-3 py-2.5 font-mono font-bold text-text">
                      {wire.pin}
                    </td>
                    <td className="px-3 py-2.5 text-text-secondary">
                      {wire.color}
                    </td>
                    <td className="px-3 py-2.5 text-text-muted">{wire.pair}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-4 w-8 rounded-sm border border-white/10"
                          style={{
                            background: wire.stripe
                              ? `repeating-linear-gradient(90deg, ${wire.hex} 0px, ${wire.hex} 4px, ${wire.stripe} 4px, ${wire.stripe} 8px)`
                              : wire.hex,
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cable Types Info */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-card-border bg-card-bg p-6">
            <h3 className="mb-3 font-semibold text-text">Прямой кабель (Straight-through)</h3>
            <p className="mb-3 text-sm text-text-secondary">
              Оба конца обжаты одинаково (обычно T-568B на обоих концах).
              Используется для подключения:
            </p>
            <ul className="space-y-1 text-sm text-text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-success" />
                Компьютер → Коммутатор
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-success" />
                Маршрутизатор → Коммутатор
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-card-border bg-card-bg p-6">
            <h3 className="mb-3 font-semibold text-text">Кроссовер кабель (Crossover)</h3>
            <p className="mb-3 text-sm text-text-secondary">
              Один конец — T-568A, другой — T-568B. Используется для
              подключения:
            </p>
            <ul className="space-y-1 text-sm text-text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-success" />
                Компьютер → Компьютер
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-success" />
                Коммутатор → Коммутатор
              </li>
            </ul>
            <p className="mt-2 text-xs text-text-muted">
              * Современное оборудование с Auto-MDI/X определяет тип
              автоматически
            </p>
          </div>
        </div>

        {/* Categories Table */}
        <div className="mb-8 rounded-2xl border border-card-border bg-card-bg p-6">
          <h2 className="mb-4 text-lg font-semibold text-text">
            Категории витой пары
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-3 py-2 font-semibold text-text-muted">Категория</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Скорость</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Частота</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Применение</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr
                    key={cat.name}
                    className="border-b border-border/50 transition-colors hover:bg-surface-hover"
                  >
                    <td className="px-3 py-2.5 font-mono font-bold text-primary">
                      {cat.name}
                    </td>
                    <td className="px-3 py-2.5 text-text">{cat.speed}</td>
                    <td className="px-3 py-2.5 text-text-secondary">{cat.freq}</td>
                    <td className="px-3 py-2.5 text-text-muted">{cat.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Step by Step */}
        <div className="rounded-2xl border border-card-border bg-card-bg p-6">
          <h2 className="mb-6 text-lg font-semibold text-text">
            Пошаговая инструкция по обжимке
          </h2>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <div className="pt-1 text-sm text-text-secondary">{step}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-primary/5 p-4">
            <Info size={18} className="mt-0.5 shrink-0 text-primary" />
            <p className="text-sm text-text-secondary">
              <strong className="text-text">Совет:</strong> Для прямого
              кабеля (самый частый случай) используйте стандарт T-568B на
              обоих концах. Перед обжимкой убедитесь, что все провода
              вставлены до конца коннектора — они должны быть видны через
              прозрачный пластик.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
