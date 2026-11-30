import { Avatar, AvatarGroup } from "@/registry/ui/avatar";

export default function AvatarDemo() {
	return (
		<div className="flex flex-col items-center gap-6">
			<div className="flex items-center gap-3">
				<Avatar name="Dogxi" src="https://github.com/dogxii.png" size={40} />
				<Avatar name="狗大王" size={40} />
				<Avatar name="Jerry Lin" size={40} />
				<Avatar name="Viki" size={40} />
			</div>
			<AvatarGroup max={4}>
				<Avatar name="Dogxi" src="https://github.com/dogxii.png" />
				<Avatar name="狗管家" />
				<Avatar name="Jerry" />
				<Avatar name="Viki" />
				<Avatar name="Mochi" />
				<Avatar name="Bun" />
			</AvatarGroup>
		</div>
	);
}
