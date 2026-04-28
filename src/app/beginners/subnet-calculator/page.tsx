"use client";

import { useState, useMemo } from "react";
import { Calculator, Copy, Check, Info } from "lucide-react";

function ipToNumber(ip: string): number {
  const parts = ip.split(".").map(Number);
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function numberToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join(".");
}

function cidrToMask(cidr: number): number {
  return cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
}

function getIpClass(firstOctet: number): string {
  if (firstOctet < 128) return "A";
  if (firstOctet < 192) return "B";
  if (firstOctet < 224) return "C";
  if (firstOctet < 240) return "D (Multicast)";
  return "E (Reserved)";
}

function isPrivate(ip: number): boolean {
  const first = (ip >>> 24) & 255;
  const second = (ip >>> 16) & 255;
  if (first === 10) return true;
  if (first === 172 && second >= 16 && second <= 31) return true;
  if (first === 192 && second === 168) return true;
  return false;
}

function toBinary(num: number): string {
  return [
    ((num >>> 24) & 255).toString(2).padStart(8, "0"),
    ((num >>> 16) & 255).toString(2).padStart(8, "0"),
    ((num >>> 8) & 255).toString(2).padStart(8, "0"),
    (num & 255).toString(2).padStart(8, "0"),
  ].join(".");
}

function ResultRow({
  label,
  value,
  binary,
  copyKey,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  binary?: string;
  copyKey: string;
  copied: string | null;
  onCopy: (text: string, key: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-border/50 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-text-muted">{label}</span>
      <div className="flex items-center gap-2">
        <div className="text-right">
          <span className="font-mono text-sm text-text">{value}</span>
          {binary && (
            <div className="font-mono text-xs text-text-muted">{binary}</div>
          )}
        </div>
        <button
          onClick={() => onCopy(value, copyKey)}
          className="rounded-md p-1 text-text-muted transition-colors hover:text-primary"
          title="Копировать"
        >
          {copied === copyKey ? (
            <Check size={14} className="text-success" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>
    </div>
  );
}

const commonSubnets = [
  { cidr: 8, mask: "255.0.0.0", hosts: "16 777 214" },
  { cidr: 16, mask: "255.255.0.0", hosts: "65 534" },
  { cidr: 24, mask: "255.255.255.0", hosts: "254" },
  { cidr: 25, mask: "255.255.255.128", hosts: "126" },
  { cidr: 26, mask: "255.255.255.192", hosts: "62" },
  { cidr: 27, mask: "255.255.255.224", hosts: "30" },
  { cidr: 28, mask: "255.255.255.240", hosts: "14" },
  { cidr: 29, mask: "255.255.255.248", hosts: "6" },
  { cidr: 30, mask: "255.255.255.252", hosts: "2" },
  { cidr: 31, mask: "255.255.255.254", hosts: "2*" },
  { cidr: 32, mask: "255.255.255.255", hosts: "1" },
];

export default function SubnetCalculatorPage() {
  const [ipInput, setIpInput] = useState("192.168.1.100");
  const [cidrInput, setCidrInput] = useState(24);
  const [copied, setCopied] = useState<string | null>(null);

  const result = useMemo(() => {
    const parts = ipInput.split(".").map(Number);
    if (
      parts.length !== 4 ||
      parts.some((p) => isNaN(p) || p < 0 || p > 255)
    ) {
      return null;
    }
    if (cidrInput < 0 || cidrInput > 32) return null;

    const ip = ipToNumber(ipInput);
    const mask = cidrToMask(cidrInput);
    const network = (ip & mask) >>> 0;
    const broadcast = (network | ~mask) >>> 0;
    const firstHost = cidrInput >= 31 ? network : (network + 1) >>> 0;
    const lastHost = cidrInput >= 31 ? broadcast : (broadcast - 1) >>> 0;
    const totalHosts = cidrInput >= 31 ? Math.pow(2, 32 - cidrInput) : Math.pow(2, 32 - cidrInput) - 2;

    return {
      ip,
      mask,
      network,
      broadcast,
      firstHost,
      lastHost,
      totalHosts: Math.max(totalHosts, 0),
      ipClass: getIpClass(parts[0]),
      isPrivate: isPrivate(ip),
    };
  }, [ipInput, cidrInput]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="animate-fade-in px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Calculator size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Инструмент
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-text">
            Калькулятор подсетей
          </h1>
          <p className="max-w-3xl text-text-secondary">
            Введите IP-адрес и маску подсети для расчёта параметров сети.
          </p>
        </div>

        {/* Calculator */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Input */}
          <div className="rounded-2xl border border-card-border bg-card-bg p-6">
            <h2 className="mb-4 text-lg font-semibold text-text">
              Входные данные
            </h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">
                  IP-адрес
                </label>
                <input
                  type="text"
                  value={ipInput}
                  onChange={(e) => setIpInput(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface-alt px-4 py-2.5 font-mono text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="192.168.1.100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">
                  Префикс (CIDR): /{cidrInput}
                </label>
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={cidrInput}
                  onChange={(e) => setCidrInput(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-text-muted">
                  <span>/0</span>
                  <span>/8</span>
                  <span>/16</span>
                  <span>/24</span>
                  <span>/32</span>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">
                  Маска подсети
                </label>
                <input
                  type="text"
                  value={result ? numberToIp(result.mask) : ""}
                  readOnly
                  className="w-full rounded-lg border border-border bg-surface-alt px-4 py-2.5 font-mono text-sm text-text-muted"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-2xl border border-card-border bg-card-bg p-6">
            <h2 className="mb-4 text-lg font-semibold text-text">
              Результаты
            </h2>
            {result ? (
              <div>
                <ResultRow
                  label="Адрес сети"
                  value={numberToIp(result.network)}
                  binary={toBinary(result.network)}
                  copyKey="network"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <ResultRow
                  label="Маска подсети"
                  value={`${numberToIp(result.mask)} (/${cidrInput})`}
                  binary={toBinary(result.mask)}
                  copyKey="mask"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <ResultRow
                  label="Широковещательный"
                  value={numberToIp(result.broadcast)}
                  binary={toBinary(result.broadcast)}
                  copyKey="broadcast"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <ResultRow
                  label="Первый хост"
                  value={numberToIp(result.firstHost)}
                  copyKey="first"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <ResultRow
                  label="Последний хост"
                  value={numberToIp(result.lastHost)}
                  copyKey="last"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <ResultRow
                  label="Кол-во хостов"
                  value={result.totalHosts.toLocaleString("ru-RU")}
                  copyKey="hosts"
                  copied={copied}
                  onCopy={copyToClipboard}
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Класс {result.ipClass}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      result.isPrivate
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {result.isPrivate ? "Частная сеть" : "Публичная сеть"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex h-40 items-center justify-center text-sm text-text-muted">
                Введите корректный IP-адрес
              </div>
            )}
          </div>
        </div>

        {/* Common Subnets Reference */}
        <div className="rounded-2xl border border-card-border bg-card-bg p-6">
          <h2 className="mb-4 text-lg font-semibold text-text">
            Таблица распространённых подсетей
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-3 py-2 font-semibold text-text-muted">CIDR</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Маска</th>
                  <th className="px-3 py-2 font-semibold text-text-muted">Хостов</th>
                </tr>
              </thead>
              <tbody>
                {commonSubnets.map((s) => (
                  <tr
                    key={s.cidr}
                    className={`border-b border-border/50 transition-colors hover:bg-surface-hover ${
                      s.cidr === cidrInput ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="px-3 py-2 font-mono font-bold text-primary">
                      /{s.cidr}
                    </td>
                    <td className="px-3 py-2 font-mono text-text">{s.mask}</td>
                    <td className="px-3 py-2 text-text-secondary">{s.hosts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-start gap-2 text-xs text-text-muted">
            <Info size={14} className="mt-0.5 shrink-0" />
            <span>* /31 — используется для point-to-point соединений (RFC 3021)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
