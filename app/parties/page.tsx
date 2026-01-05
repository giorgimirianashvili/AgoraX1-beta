"use client";

import React, { useEffect, useMemo, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { Search, TrendingUp, Users, Filter, BarChart3, ArrowRight, Sparkles } from "lucide-react";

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
	const [selectedIdeology, setSelectedIdeology] = useState<string | null>(null);
	const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
	const itemRefs = useRef<Map<string, HTMLElement>>(new Map());

	useEffect(() => {
		let mounted = true;
		setLoading(true);
		fetchParties()
			.then((data) => {
				if (!mounted) return;
				setParties(data);
				// Auto-select first party
				if (data.length > 0 && !selectedId) {
					setSelectedId(data[0].id);
				}
			})
			.finally(() => {
				if (mounted) setLoading(false);
			});
		return () => {
			mounted = false;
		};
	}, []);

	// Intersection Observer for animations
	useEffect(() => {
		const observers: IntersectionObserver[] = [];

		itemRefs.current.forEach((ref, id) => {
			if (!ref) return;

			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting) {
						setVisibleItems((prev) => new Set([...prev, id]));
					}
				},
				{ threshold: 0.1 }
			);

			observer.observe(ref);
			observers.push(observer);
		});

		return () => {
			observers.forEach((observer) => observer.disconnect());
		};
	}, [parties]);

	const filtered = useMemo(() => {
		let result = parties;

		// Filter by ideology
		if (selectedIdeology) {
			result = result.filter((p) => p.ideology === selectedIdeology);
		}

		// Filter by search query
		const q = query.trim().toLowerCase();
		if (q) {
			result = result.filter(
				(p) =>
					p.name.toLowerCase().includes(q) ||
					p.short.toLowerCase().includes(q) ||
					p.ideology.toLowerCase().includes(q) ||
					p.description.toLowerCase().includes(q)
			);
		}

		// Sort by popularity
		return result.sort((a, b) => b.popularity - a.popularity);
	}, [parties, query, selectedIdeology]);

	const selected = parties.find((p) => p.id === selectedId) ?? null;

	const ideologies = useMemo(() => {
		return Array.from(new Set(parties.map((p) => p.ideology)));
	}, [parties]);

	const stats = useMemo(() => {
		if (!parties.length) return null;
		const totalMembers = parties.reduce((sum, p) => sum + p.members, 0);
		const avgPopularity =
			parties.reduce((sum, p) => sum + p.popularity, 0) / parties.length;
		return { totalMembers, avgPopularity: Math.round(avgPopularity) };
	}, [parties]);

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
			<Navbar />

			{/* Hero Section */}
			<div className="bg-gradient-to-r from-red-500 to-red-600 py-12 sm:py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center">
						<h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
							პოლიტიკური პარტიები
						</h1>
						<p className="text-xl text-red-50 max-w-2xl mx-auto">
							გაიგეთ მეტი ყველა პოლიტიკური პარტიის შესახებ, მათი იდეოლოგიის, მხარდაჭერისა და წევრების შესახებ
						</p>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Stats Bar */}
				{stats && (
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
						<div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
							<div className="flex items-center gap-3">
								<div className="bg-red-100 p-3 rounded-lg">
									<Users className="w-6 h-6 text-red-600" />
								</div>
								<div>
									<p className="text-sm text-gray-600">სულ პარტია</p>
									<p className="text-2xl font-bold text-gray-900">{parties.length}</p>
								</div>
							</div>
						</div>
						<div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
							<div className="flex items-center gap-3">
								<div className="bg-blue-100 p-3 rounded-lg">
									<TrendingUp className="w-6 h-6 text-blue-600" />
								</div>
								<div>
									<p className="text-sm text-gray-600">საშუალო მხარდაჭერა</p>
									<p className="text-2xl font-bold text-gray-900">{stats.avgPopularity}%</p>
								</div>
							</div>
						</div>
						<div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
							<div className="flex items-center gap-3">
								<div className="bg-green-100 p-3 rounded-lg">
									<BarChart3 className="w-6 h-6 text-green-600" />
								</div>
								<div>
									<p className="text-sm text-gray-600">სულ წევრები</p>
									<p className="text-2xl font-bold text-gray-900">
										{stats.totalMembers.toLocaleString()}
									</p>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Filters and Search */}
				<div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-200">
					<div className="flex flex-col lg:flex-row gap-4">
						{/* Search */}
						<div className="flex-1 relative">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
							<input
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder="იპოვე პარტია, იდეოლოგია ან აღწერა..."
								className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base"
							/>
						</div>

						{/* Ideology Filter */}
						<div className="flex items-center gap-2 flex-wrap">
							<Filter className="w-5 h-5 text-gray-400" />
							<button
								onClick={() => setSelectedIdeology(null)}
								className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
									!selectedIdeology
										? "bg-red-600 text-white"
										: "bg-gray-100 text-gray-700 hover:bg-gray-200"
								}`}
							>
								ყველა
							</button>
							{ideologies.map((ideology) => (
								<button
									key={ideology}
									onClick={() =>
										setSelectedIdeology(
											selectedIdeology === ideology ? null : ideology
										)
									}
									className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
										selectedIdeology === ideology
											? "bg-red-600 text-white"
											: "bg-gray-100 text-gray-700 hover:bg-gray-200"
									}`}
								>
									{ideology}
								</button>
							))}
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Party Cards */}
					<div className="lg:col-span-2">
						{loading && (
							<div className="text-center py-12">
								<div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
								<p className="mt-4 text-gray-600">იტვირთება...</p>
							</div>
						)}

						{!loading && filtered.length === 0 && (
							<div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-200">
								<Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
								<p className="text-lg text-gray-600">არცერთი პარტია არ მოიძებნა</p>
								<p className="text-sm text-gray-500 mt-2">
									სცადეთ სხვა ძიების კრიტერიუმები
								</p>
							</div>
						)}

						{!loading && (
							<div className="space-y-4">
								{filtered.map((party, index) => (
									<article
										key={party.id}
										ref={(el) => {
											if (el) {
												itemRefs.current.set(party.id, el as HTMLElement);
											} else {
												itemRefs.current.delete(party.id);
											}
										}}
										onClick={() => setSelectedId(party.id)}
										className={`bg-white rounded-xl shadow-md border-2 transition-all duration-300 cursor-pointer hover:shadow-lg transform hover:-translate-y-1 ${
											selectedId === party.id
												? "border-red-500 shadow-lg scale-[1.02]"
												: "border-gray-200 hover:border-red-300"
										} ${
											visibleItems.has(party.id)
												? "opacity-100 translate-y-0 scale-100 animate-popup"
												: "opacity-0 translate-y-10 scale-95"
										}`}
										style={{
											transitionDelay: visibleItems.has(party.id)
												? `${Math.min(index, 10) * 0.05}s`
												: "0s",
										}}
									>
										<div className="p-6">
											<div className="flex items-start gap-4">
												{/* Party Icon */}
												<div
													className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg"
													style={{
														background:
															party.color ||
															"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
													}}
												>
													{party.short}
												</div>

												{/* Content */}
												<div className="flex-1 min-w-0">
													<div className="flex items-start justify-between gap-4 mb-2">
														<div>
															<h3 className="text-xl font-bold text-gray-900 mb-1">
																{party.name}
															</h3>
															<span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
																{party.ideology}
															</span>
														</div>
														<div className="text-right flex-shrink-0">
															<div className="text-2xl font-bold text-red-600">
																{party.popularity}%
															</div>
															<div className="text-xs text-gray-500">მხარდაჭერა</div>
														</div>
													</div>

													<p className="text-sm text-gray-600 mb-4 line-clamp-2">
														{party.description}
													</p>

													{/* Popularity Bar */}
													<div className="mb-4">
														<div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
															<div
																className="h-full rounded-full transition-all duration-500"
																style={{
																	width: `${party.popularity}%`,
																	background: party.color || "#ef4444",
																}}
															></div>
														</div>
													</div>

													{/* Footer */}
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2 text-sm text-gray-500">
															<Users className="w-4 h-4" />
															<span>{party.members.toLocaleString()} წევრი</span>
														</div>
														<button className="flex items-center gap-1 text-red-600 hover:text-red-700 text-sm font-medium transition-colors">
															დათვალიერება
															<ArrowRight className="w-4 h-4" />
														</button>
													</div>
												</div>
											</div>
										</div>
									</article>
								))}
							</div>
						)}
					</div>

					{/* Sidebar - Details Panel */}
					<aside className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)]">
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sticky top-8">
							{selected ? (
								<div className="space-y-6">
									{/* Header */}
									<div>
										<div
											className="w-20 h-20 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg mx-auto mb-4"
											style={{
												background:
													selected.color ||
													"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
											}}
										>
											{selected.short}
										</div>
										<h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
											{selected.name}
										</h2>
										<div className="text-center">
											<span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
												{selected.ideology}
											</span>
										</div>
									</div>

									{/* Popularity */}
									<div>
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm font-medium text-gray-700">მხარდაჭერა</span>
											<span className="text-xl font-bold text-red-600">
												{selected.popularity}%
											</span>
										</div>
										<div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
											<div
												className="h-full rounded-full transition-all duration-500"
												style={{
													width: `${selected.popularity}%`,
													background: selected.color || "#ef4444",
												}}
											></div>
										</div>
									</div>

									{/* Description */}
									<div>
										<h3 className="text-sm font-semibold text-gray-900 mb-2">აღწერა</h3>
										<p className="text-sm text-gray-600 leading-relaxed">
											{selected.description}
										</p>
									</div>

									{/* Stats */}
									<div className="bg-gray-50 rounded-lg p-4 space-y-3">
										<div className="flex items-center justify-between">
											<span className="text-sm text-gray-600 flex items-center gap-2">
												<Users className="w-4 h-4" />
												წევრები
											</span>
											<span className="text-sm font-semibold text-gray-900">
												{selected.members.toLocaleString()}
											</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="text-sm text-gray-600 flex items-center gap-2">
												<TrendingUp className="w-4 h-4" />
												პოპულარობა
											</span>
											<span className="text-sm font-semibold text-gray-900">
												{selected.popularity}%
											</span>
										</div>
									</div>

									{/* Actions */}
									<div className="space-y-2">
										<Link
											href={`/parties/${selected.id}`}
											className="block w-full px-4 py-3 bg-red-600 text-white rounded-lg text-center font-medium hover:bg-red-700 transition-colors"
										>
											დეტალურად ნახვა
										</Link>
										<button
											onClick={() => alert("ფუნქციონალი მალე დაემატება")}
											className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg text-center font-medium hover:bg-gray-200 transition-colors"
										>
											გაზიარება
										</button>
									</div>
								</div>
							) : (
								<div className="text-center py-12">
									<Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
									<p className="text-gray-500">აირჩიეთ პარტია დეტალებისთვის</p>
								</div>
							)}
						</div>
					</aside>
				</div>
			</div>

			<Footer />
		</div>
	);
}
