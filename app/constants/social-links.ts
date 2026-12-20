import IconFacebook from "~/assets/svg/icon-facebook.svg?component";
import IconPinterest from "~/assets/svg/icon-pinterest.svg?component";
import IconTwitter from "~/assets/svg/icon-twitter.svg?component";

export interface SocialLinksItem {
  icon: Component;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLinksItem[] = [
    {
        icon: IconFacebook,
        label: 'Like us on Facebook',
        href: 'https://facebook.com'
    },
    {
        icon: IconPinterest,
        label: 'Follow us on Pinterest',
        href: 'https://pinterest.com'
    },
    {
        icon: IconTwitter,
        label: 'Follow us on Twitter',
        href: 'https://twitter.com'
    },
];
