type NavGroup = "primary" | "cta";

interface NavItem {
  label: string;
  to: string;
  order: number;
}

export const useNavRoutes = () => {
  const router = useRouter();

  return computed(() => {
    const routes = router
      .getRoutes()
      .filter(
        (route) => Boolean(route.meta.navLabel) && !route.path.includes(":"),
      );

    const getGroup = (group: NavGroup): NavItem[] =>
      routes
        .filter((route) => (route.meta.navGroup ?? "primary") === group)
        .map((route) => ({
          label: String(route.meta.navLabel),
          to: route.path,
          order: Number(route.meta.navOrder ?? 99),
        }))
        .sort((a, b) => a.order - b.order);

    return {
      primary: getGroup("primary"),
      contact: getGroup("cta")[0] ?? null,
    };
  });
};
