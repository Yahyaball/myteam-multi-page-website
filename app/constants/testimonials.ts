export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "The team perfectly fit the specialized skill set required. They focused on the most essential features helping us launch the platform eight months faster than planned.",
    name: "Kady Baker",
    role: "Product Manager at Bookmark",
    avatar: "/avatar-kady.jpg",
  },
  {
    quote:
      "We needed to automate our entire onboarding process. The team came in and built out the whole journey. Since going live, user retention has gone through the roof!",
    name: "Aiysha Reese",
    role: "Founder of Manage",
    avatar: "/avatar-aiysha.jpg",
  },
  {
    quote:
      "Amazing. Our team helped us build an app that delivered a new experience for hiring a physio. The launch was an instant success with 100k downloads in the first month.",
    name: "Arthur Clarke",
    role: "Co-founder of MyPhysio",
    avatar: "/avatar-arthur.jpg",
  },
];
