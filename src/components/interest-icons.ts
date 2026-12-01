import bowlSteam from "@phosphor-icons/core/assets/duotone/bowl-steam-duotone.svg?raw";
import cat from "@phosphor-icons/core/assets/duotone/cat-duotone.svg?raw";
import diceFive from "@phosphor-icons/core/assets/duotone/dice-five-duotone.svg?raw";
import filmSlate from "@phosphor-icons/core/assets/duotone/film-slate-duotone.svg?raw";
import flowerTulip from "@phosphor-icons/core/assets/duotone/flower-tulip-duotone.svg?raw";
import packageIcon from "@phosphor-icons/core/assets/duotone/package-duotone.svg?raw";

/** Duotone icons an "Off the clock" card may show; the About content names them by key. */
export const interestIcons = {
	"bowl-steam": bowlSteam,
	cat,
	"dice-five": diceFive,
	"film-slate": filmSlate,
	"flower-tulip": flowerTulip,
	package: packageIcon,
};

export type InterestIcon = keyof typeof interestIcons;
