import { Gift, Play, Sparkles } from "lucide-react";
import { JuicyButton } from "@/registry/ui/juicy-button";
import { tx } from "../i18n";

export default function JuicyButtonDemo() {
	return (
		<div className="flex flex-col items-center gap-4">
			<JuicyButton size="lg">
				<Play fill="currentColor" /> {tx("开始游戏", "Play")}
			</JuicyButton>
			<div className="flex flex-wrap justify-center gap-3">
				<JuicyButton color="blue">{tx("继续", "Continue")}</JuicyButton>
				<JuicyButton color="orange">
					<Gift /> {tx("领取", "Claim")}
				</JuicyButton>
				<JuicyButton color="pink">
					<Sparkles /> {tx("抽卡", "Draw")}
				</JuicyButton>
				<JuicyButton color="gray">{tx("设置", "Settings")}</JuicyButton>
			</div>
		</div>
	);
}
