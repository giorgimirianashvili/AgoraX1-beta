import Link from "next/link";
import { Terminal, Key, Cloud, AlertTriangle, ListFilter } from "lucide-react";

const logTypes = [
  {
    type: "all",
    label: "ყველა ლოგი",
    color: "bg-gray-100 text-gray-800",
    icon: <Terminal className="w-4 h-4 mr-2" />,
  },
  {
    type: "auth",
    label: "ავთენტიკაცია",
    color: "bg-blue-100 text-blue-800",
    icon: <Key className="w-4 h-4 mr-2" />,
  },
  {
    type: "api",
    label: "API ლოგები",
    color: "bg-green-100 text-green-800",
    icon: <Cloud className="w-4 h-4 mr-2" />,
  },
  {
    type: "errors",
    label: "შეცდომები",
    color: "bg-red-100 text-red-800",
    icon: <AlertTriangle className="w-4 h-4 mr-2" />,
  },
];

const logStats = {
  all: 5,
  auth: 2,
  api: 2,
  errors: 1,
};

export default function SidebarLogs({ activeType }: { activeType?: string }) {
  return (
    <aside className="w-80 min-h-screen p-6 border-l bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 shadow-2xl flex flex-col gap-6 sticky top-0 right-0">
      <h2 className="text-2xl font-bold mb-2 text-blue-400 flex items-center gap-2">
        <Terminal className="w-6 h-6 text-blue-400" /> ლოგების ნავიგაცია
      </h2>
      {/* Search/filter input */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="ფილტრი ან ძიება..."
          className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
        />
        <ListFilter className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
      </div>
      {/* Log stats */}
      <div className="flex flex-row gap-2 mb-4">
        {logTypes.map((log) => (
          <div
            key={log.type}
            className={`flex flex-col items-center px-2 py-1 rounded-lg ${log.color} text-xs font-semibold min-w-[60px]`}
          >
            <span>{logStats[log.type as keyof typeof logStats]}</span>
            <span className="capitalize">{log.type}</span>
          </div>
        ))}
      </div>
      {/* Navigation */}
      <nav className="flex flex-col gap-2 mt-2">
        {logTypes.map((log) => (
          <Link
            key={log.type}
            href={log.type === "all" ? "/logs" : `/logs?type=${log.type}`}
            className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors border border-transparent hover:border-blue-400 gap-2 ${log.color} ${activeType === log.type ? "ring-2 ring-blue-400" : ""}`}
          >
            {log.icon}
            {log.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto text-xs text-gray-400 pt-8 border-t border-gray-700">
        Powered by{" "}
        <span className="text-blue-400 font-bold">SportsX DevTools</span>
      </div>
    </aside>
  );
}
