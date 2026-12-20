import IconPerson from "~/assets/svg/icon-person.svg?component";
import IconCog from "~/assets/svg/icon-cog.svg?component";
import IconChart from "~/assets/svg/icon-chart.svg?component";

export interface BuildItem {
  icon: Component;
  title: string;
  description: string;
}

export const MANAGE_ITEMS: readonly BuildItem[] = [
  {
    icon: IconPerson,
    title: "Experienced Individuals",
    description:
      "Our network is made up of highly experienced professionals who are passionate about what they do.",
  },
  {
    icon: IconCog,
    title: "Easy to Implement",
    description:
      "Our processes have been refined over years of implementation meaning our teams always deliver.",
  },
  {
    icon: IconChart,
    title: "Enhanced Productivity",
    description:
      "Our customized platform with in-built analytics helps you manage your distributed teams.",
  },
];
