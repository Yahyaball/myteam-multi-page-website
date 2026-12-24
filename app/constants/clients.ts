export interface ClientItem {
  logo: string;
  name: string;
  href: string;
  width: string;
}

export const CLIENTS: ClientItem[] = [
  {
    logo: "/logo-the-verge.png",
    name: "The Verge",
    href: "https://www.theverge.com/",
    width: "146.56px md:103px lg:165px",
  },
  {
    logo: "/logo-jakarta-post.png",
    name: "The Jakarta Post",
    href: "https://www.thejakartapost.com/",
    width: "162.21px md:114px lg:184px",
  },
  {
    logo: "/logo-the-guardian.png",
    name: "The Guardian",
    href: "https://www.theguardian.com/",
    width: "159.37px md:112px lg:180px",
  },
  {
    logo: "/logo-tech-radar.png",
    name: "Tech Radar",
    href: "https://www.techradar.com/",
    width: "146.56px md:103px lg:165px",
  },
  {
    logo: "/logo-gadgets-now.png",
    name: "Gadgets Now",
    href: "https://gadgetsnow.indiatimes.com/",
    width: "86.8px md:61px lg:98px",
  },
];
