"use client";

import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Link from "next/link";

type Party = {
	id: string;
	name: string;
	short: string;
	description: string;
	ideology: string;
	members: number;
	color?: string;
	popularity: number;
};

// Dummy data — stored here so it's easy to swap the fetcher to a real API later.
const MOCK_PARTIES: Party[] = [
	{
		id: "p1",
		name: "ქართული ოცნება",
		short: "ოცნება",
		description: "ეროვნულ-კონსერვატიული პარტია, ეკონომიკური გეგმებით და რეგიონული პოლიტიკით.",
		ideology: "კონსერვატიზმი",
		members: 12000,
		popularity: 78,
	},
	{
		id: "p2",
		name: "ნაციონალური მოძრაობა",
		short: "ნაცები",
		description: "ლიბერალური პლატფორმა, ძლიერი ურბანულ და ახალგაზრდულ ტენდენციებზე.",
		ideology: "ლიბერალიზმი",
		members: 8600,
		color: "#3b82f6",
		popularity: 62,
	},
	{
		id: "p3",
		name: "ნეიტრალური სენთრი",
		short: "ნეიტრალები",
		description: "პროგრამა, ორი პარტიის შორის ფილტრის როლისთვის — ფოკუსი კეთილდღეობაზე.",
		ideology: "ცენტრიზმი",
		members: 2300,
		color: "#f59e0b",
		popularity: 34,
	},
	{
		id: "p4",
		name: "ახალი აღმდგენი მოძრაობა",
		short: "ახალი მოძრაობა",
		description: "ახალი მოღვაწეები, რაციონალური რეფორმებით და თანამშრომლობით.",
		ideology: "პოპულიზმი",
		members: 410,
		color: "#8b5cf6",
		popularity: 19,
	},
	// add more dummy items to make the local DB slightly larger
	...Array.from({ length: 6 }).map((_, i) => ({
		id: `extra-${i}`,
		name: `პარტია ${i + 1}`,
		short: `პ${i + 1}`,
		description: `დამატებითი პარტია #${i + 1} სარდლობით.`,
		ideology: ["ცენტრიზმი", "ლიბერალიზმი", "კონსერვატიზმი"][i % 3],
		members: 100 + i * 50,
		color: ["#10b981", "#06b6d4", "#f97316"][i % 3],
		popularity: 10 + i * 5,
	}))
];

// Fetcher: currently returns mock data but can be swapped to call `fetch('/api/parties')`.
async function fetchParties(): Promise<Party[]> {
	// Simulate network latency
	return new Promise((resolve) => setTimeout(() => resolve(MOCK_PARTIES), 150));
}

export default function PartiesPage() {
	const [parties, setParties] = useState<Party[]>([]);
	const [query, setQuery] = useState("");
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let mounted = true;
		setLoading(true);
		fetchParties()
			.then((data) => {
				if (!mounted) return;
				setParties(data);
			})
			.finally(() => {
				if (mounted) setLoading(false);
			});
		return () => {
			mounted = false;
		};
	}, []);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return parties;
		return parties.filter(
			(p) => p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q) || p.ideology.toLowerCase().includes(q)
		);
	}, [parties, query]);

	const selected = parties.find((p) => p.id === selectedId) ?? null;

	return (
		<div className="min-h-screen bg-gray-50">
			<Navbar />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
				{/* Main content */}
				<main className="flex-1 lg:mr-80">
					<div className="bg-white shadow sm:rounded-lg border border-gray-200 p-4">
						<div className="flex items-center justify-between mb-4">
							<div>
								<h1 className="text-2xl font-semibold text-gray-800">პარტიები</h1>
								<p className="text-sm text-gray-500">სადაინტერესო პარტიების ძიება და ნახვა.</p>
							</div>
							<div className="w-80">
								<input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="იპოვე პარტია ან იდეოლოგია..."
									className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
							{/* List */}
							<section className="lg:col-span-2">
								<div className="space-y-3">
									{loading && (
										<div className="text-sm text-gray-500">იტვირთება...</div>
									)}

									{!loading && filtered.length === 0 && (
										<div className="text-sm text-gray-500">არცერთი პარტია არ მოიძებნა.</div>
									)}

									{filtered.map((p) => (
										<article
											key={p.id}
											onClick={() => setSelectedId(p.id)}
											className={`cursor-pointer p-4 rounded-lg border transition-colors hover:shadow-md flex items-start gap-4 ${selectedId === p.id ? "ring-2 ring-red-300" : ""}`}
										>
											<div className="flex-shrink-0">
												<div className="w-12 h-12 rounded-md flex items-center justify-center text-white font-semibold" style={{ background: p.color ?? "#6b7280" }}>
													{p.short}
												</div>
											</div>

											<div className="flex-1">
												<div className="flex items-center justify-between">
													<h3 className="text-lg font-medium text-gray-800">{p.name}</h3>
													<div className="text-sm text-gray-500">მხარდაჭერა: {p.popularity}%</div>
												</div>
												<p className="text-sm text-gray-600 mt-1">{p.description}</p>
												<div className="mt-2 flex items-center gap-3">
													<span className="text-xs px-2 py-1 bg-gray-100 rounded">იდეოლოგია: {p.ideology}</span>
													<span className="text-xs px-2 py-1 bg-gray-100 rounded">წევრები: {p.members}</span>
													<Link href={`#${p.id}`} className="ml-auto text-sm text-red-600 hover:underline">
														დათვალიერება
													</Link>
												</div>
											</div>
										</article>
									))}
								</div>
							</section>

							{/* Details */}
							<aside className="space-y-4">
								<div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
									{selected ? (
										<>
											<div className="flex items-center gap-3">
												<div className="w-12 h-12 rounded-md flex items-center justify-center text-white font-semibold" style={{ background: selected.color ?? "#6b7280" }}>
													{selected.short}
												</div>
												<div>
													<h4 className="text-lg font-semibold text-gray-800">{selected.name}</h4>
													<div className="text-sm text-gray-500">იდეოლოგია: {selected.ideology}</div>
												</div>
											</div>

											<p className="mt-3 text-sm text-gray-700">{selected.description}</p>

											<div className="mt-4 text-sm text-gray-600 space-y-1">
												<div>წევრები: {selected.members}</div>
												<div>პოპულარობა: {selected.popularity}%</div>
											</div>

											<div className="mt-4 flex gap-2">
												<Link href={`/#`} className="inline-block px-3 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700">მეტი დეტალურად</Link>
												<button onClick={() => alert('გაგზავნით API-ს (იმიტაცია)')} className="px-3 py-2 bg-gray-100 text-gray-800 rounded-md text-sm hover:bg-gray-200">დახვეწა</button>
											</div>
										</>
									) : (
										<div className="text-sm text-gray-500">გთხოვთ აირჩიოთ პარტია სიიდან დეტალებისთვის.</div>
									)}
								</div>

								<div className="bg-white p-3 rounded-lg border border-gray-200">
									<h5 className="text-sm font-medium text-gray-800">კლასიფიკაცია</h5>
									<p className="text-xs text-gray-500 mt-2">ფილტრები და სწრაფი სტატისტიკა ადვილად გაინერგება აქედან.</p>
								</div>
							</aside>
						</div>
					</div>
				</main>

			</div>
		</div>
	);
}

