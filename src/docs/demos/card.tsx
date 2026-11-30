import { Button } from "@/registry/ui/button";
import { Card, CardDescription, CardTitle } from "@/registry/ui/card";

export default function CardDemo() {
	return (
		<Card className="w-72 space-y-3">
			<div className="space-y-1">
				<CardTitle>Low Tide</CardTitle>
				<CardDescription>Mario · 3:48</CardDescription>
			</div>
			<div className="h-28 rounded-xl bg-gradient-to-b from-[#ffb36b] via-[#f47c6c] to-[#5b4fa8]" />
			<Button variant="solid" className="w-full">
				播放
			</Button>
		</Card>
	);
}
