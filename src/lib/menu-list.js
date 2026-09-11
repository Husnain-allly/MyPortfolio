import { House, User, FolderGit, Phone } from "lucide-react";

export function getMenuList() {
  return [
    {
      groupLabel: "Contents",
      menus: [
        {
          href: "/",
          label: "Home",
          icon: House
        },
        {
          href: "/portfolio",
          label: "Portfolio",
          icon: FolderGit
        },
        {
          href: "/about",
          label: "About",
          icon: User
        },
        {
          href: "/contact",
          label: "Contact",
          icon: Phone
        },
      ]
    }
  ];
}
