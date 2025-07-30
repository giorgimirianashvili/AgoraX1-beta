"use client";

import SidebarLogs from "./SidebarLogs";
import React from "react";
import { Download, Copy } from "lucide-react";
import { useSearchParams } from "next/navigation";

const mockLogs = [
  {
    id: 1,
    type: "auth",
    message: "User logged in",
    timestamp: "2024-06-10 12:00",
  },
  {
    id: 2,
    type: "api",
    message: "Fetched products",
    timestamp: "2024-06-10 12:01",
  },
  {
    id: 3,
    type: "errors",
    message: "Failed to fetch profile",
    timestamp: "2024-06-10 12:02",
  },
  {
    id: 4,
    type: "auth",
    message: "User logged out",
    timestamp: "2024-06-10 12:03",
  },
  {
    id: 5,
    type: "api",
    message: "Updated product info",
    timestamp: "2024-06-10 12:04",
  },
];

function LogList({ logs }: { logs: typeof mockLogs }) {
  if (!logs.length)
    return (
      <div className="text-gray-500 text-center py-8">ლოგები ვერ მოიძებნა</div>
    );
  return (
    <div className="flex flex-col gap-2 mt-2">
      {logs.map((log) => (
        <div
          key={log.id}
          className={`group border-l-4 p-4 rounded-lg shadow-sm transition-all duration-150 cursor-pointer font-mono text-sm flex flex-col gap-1 bg-gray-900/80 hover:bg-gray-800/90 active:bg-gray-950/90 border-opacity-60 ${
            log.type === "auth"
              ? "border-blue-400"
              : log.type === "api"
                ? "border-green-400"
                : log.type === "errors"
                  ? "border-red-400"
                  : "border-gray-700"
          }`}
        >
          <div className="flex justify-between items-center mb-0.5">
            <span className="font-semibold capitalize text-xs text-gray-400">
              {log.type}
            </span>
            <span className="text-xs text-gray-500">{log.timestamp}</span>
          </div>
          <div className="text-gray-100 group-hover:text-blue-200 transition-colors select-text">
            {log.message}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LogsPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "all";
  const filteredLogs =
    type === "all" ? mockLogs : mockLogs.filter((log) => log.type === type);

  // Quick actions (copy, download)
  function handleCopy() {
    navigator.clipboard.writeText(
      filteredLogs
        .map((l) => `[${l.timestamp}] (${l.type}) ${l.message}`)
        .join("\n"),
    );
  }
  function handleDownload() {
    const blob = new Blob(
      [
        filteredLogs
          .map((l) => `[${l.timestamp}] (${l.type}) ${l.message}`)
          .join("\n"),
      ],
      { type: "text/plain" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logs-${type}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex min-h-screen bg-gray-950/95 w-full">
      <main className="flex-1 flex flex-col max-w-3xl mx-auto min-h-screen">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 bg-gray-950/95 border-b border-gray-800 px-8 py-6 flex items-center justify-between gap-4 shadow-lg">
          <h1 className="text-2xl font-bold text-blue-300 tracking-tight flex items-center gap-2">
            <span className="font-mono">Logs</span>
            <span className="text-xs text-gray-500 font-normal ml-2">
              ({filteredLogs.length})
            </span>
          </h1>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-gray-800 hover:bg-blue-900 text-blue-300 hover:text-white transition-colors"
              title="Copy logs"
            >
              <Copy className="w-5 h-5" />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg bg-gray-800 hover:bg-green-900 text-green-300 hover:text-white transition-colors"
              title="Download logs"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <LogList logs={filteredLogs} />
        </div>
      </main>
      <SidebarLogs activeType={type} />
    </div>
  );
}
