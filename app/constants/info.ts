import IconPerson from "~/assets/svg/icon-person.svg?component";
import IconCog from "~/assets/svg/icon-cog.svg?component";
import IconChart from "~/assets/svg/icon-chart.svg?component";

export interface InfoItem {
  icon: Component;
  description: string;
}

export const INFO: readonly InfoItem[] = [
  {
    icon: IconPerson,
    description: "The quality of our talent network",
  },
  {
    icon: IconCog,
    description: "Usage & implementation of our software",
  },
  {
    icon: IconChart,
    description: "How we help drive innovation",
  },
];
