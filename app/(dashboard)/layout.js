"use client";
import "../globals.css";
import "@/lib/fontawesome";
import Sidebar from "@/components/common/admin/Sidebar";
import Content from "@/components/common/admin/Content";
import {
  faChartLine,
  faDatabase,
  faTrophy,
  faGift,
  faBarcode,
  faFileExport,
  faCog,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const menuItems = [
  {
    label: "Dashboard",
    icon: faChartLine,
    href: "/dashboard",
  },
  {
    label: "Lihat Entry Data",
    icon: faDatabase,
    href: "/dashboard/entry-data",
  },
  {
    label: "Log Pemenang",
    icon: faTrophy,
    href: "/dashboard/log",
  },
  {
    label: "List Hadiah",
    icon: faGift,
    href: "/dashboard/gifts",
  },
  {
    label: "Contact",
    icon: faBarcode,
    href: "/dashboard/contact",
  },
  {
    label: "Export",
    icon: faFileExport,
    href: "/dashboard/export",
  },
  {
    label: "Settings",
    icon: faCog,
    href: "/dashboard/settings",
  },
  {
    label: "Logout",
    icon: faRightFromBracket,
    onClick: true,
  },
];
export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return (
    <html lang="en">
      <body>
        <div
          className={`mx-auto my-[20px] grid ${
            sidebarOpen ? "lg:grid-cols-[20%_80%]" : "lg:grid-cols-1"
          } grid-cols-1 max-w-[1200px] transition-all duration-300`}
        >
          {sidebarOpen && <Sidebar menuItems={menuItems} />}
          <Content toggleSidebar={toggleSidebar}>{children}</Content>
        </div>
      </body>
    </html>
  );
}
