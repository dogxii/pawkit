import { Gift, Play, Sparkles } from "lucide-react";
import { JuicyButton } from "@/registry/ui/juicy-button";

export default function JuicyButtonDemo() {
	return (
		<div className="flex flex-col items-center gap-4">
			<JuicyButton size="lg">
				<Play fill="currentColor" /> 开始游戏
			</JuicyButton>
			<div className="flex flex-wrap justify-center gap-3">
				<JuicyButton color="blue">继续</JuicyButton>
				<JuicyButton color="orange">
					<Gift /> 领取
				</JuicyButton>
				<JuicyButton color="pink">
					<Sparkles /> 抽卡
				</JuicyButton>
				<JuicyButton color="gray">设置</JuicyButton>
			</div>
		</div>
	);
}
