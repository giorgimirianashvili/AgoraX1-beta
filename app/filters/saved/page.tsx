"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useState } from "react";

// Mock data for saved filters (tree structure)
const savedFilters = [
  {
    id: 1,
    name: "კარდიოს ფილტრები",
    children: [
      {
        id: 2,
        name: "ბიუჯეტი: < 500₾",
        children: [
          { id: 3, name: "Usage: Sport", children: [] },
          { id: 4, name: "Type: Manual", children: [] },
        ],
      },
      {
        id: 5,
        name: "Budget: 500₾ - 1500₾",
        children: [
          { id: 6, name: "Usage: Commuting", children: [] },
        ],
      },
    ],
  },
  {
    id: 7,
    name: "Skiing Filters",
    children: [
      { id: 8, name: "Type: Motorized", children: [] },
    ],
  },
  {
    id: 7,
    name: "Skiing Filters",
    children: [
      { id: 8, name: "Type: Motorized", children: [] },
    ],
  },
];

function TreeNode({ node }: { node: any }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="ml-4 mt-2">
      <div
        className="flex items-center cursor-pointer select-none"
        onClick={() => setExpanded((e) => !e)}
      >
        {node.children && node.children.length > 0 && (
          <span className="mr-2 text-blue-600 font-bold">
            {expanded ? "▼" : "▶"}
          </span>
        )}
        <span className="text-gray-800 font-medium">{node.name}</span>
      </div>
      {expanded && node.children && node.children.length > 0 && (
        <div className="ml-4 border-l-2 border-blue-200 pl-2">
          {node.children.map((child: any) => (
            <TreeNode key={child.id} node={child} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SavedFiltersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-2xl mx-auto py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          შენახული ფილტრები
        </h1>
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          {savedFilters.length === 0 ? (
            <div className="text-gray-500 text-center">ფილტრები არ არის შენახული</div>
          ) : (
            <div className="flex flex-col gap-6">
              {savedFilters.map((filter) => (
                <div
                  key={filter.id}
                  className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border border-blue-200 rounded-lg shadow p-4"
                >
                  <TreeNode node={filter} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
} 