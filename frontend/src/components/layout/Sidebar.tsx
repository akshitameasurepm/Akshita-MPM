import { useState, useRef } from "react";
import "../../styles/css/sidebar.css";

/* ✅ MUI Icons */
import DashboardIcon from "@mui/icons-material/Dashboard";
import BarChartIcon from "@mui/icons-material/BarChart";
import PeopleIcon from "@mui/icons-material/People";
import BadgeIcon from "@mui/icons-material/Badge";
import EventIcon from "@mui/icons-material/Event";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ReceiptIcon from "@mui/icons-material/Receipt";
import SettingsIcon from "@mui/icons-material/Settings";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PaymentsIcon from "@mui/icons-material/Payments";
import AssessmentIcon from "@mui/icons-material/Assessment";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

/* ── Types ───────────────────────────────────────── */

type MenuItemType = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: MenuItemType[];
};

/* ── Menu Data ───────────────────────────────────── */

const MENU_ITEMS: MenuItemType[] = [
  { label: "Dashboard", icon: <DashboardIcon />, href: "/pages/Index.html" },
  {
    label: "KPI Dashboard",
    icon: <BarChartIcon />,
    children: [
      { label: "Operational", href: "#" },
      { label: "Staff Cancellations", href: "#" },
      { label: "Client Cancellations", href: "#" },
      { label: "Authorization", href: "#" },
      { label: "Administrative", href: "#" },
    ],
  },
  {
    label: "Clients",
    icon: <PeopleIcon />,
    children: [
      { label: "List Clients", href: "#" },
      { label: "Client List", href: "#" },
      { label: "Treatment Team", href: "#" },
      { label: "Custom Properties", href: "#" },
    ],
  },
  {
    label: "Employee",
    icon: <BadgeIcon />,
    children: [
      { label: "List Employee", href: "#" },
      { label: "Custom Properties", href: "#" },
    ],
  },
  {
    label: "Appointments",
    icon: <EventIcon />,
    children: [
      { label: "Calendar View", href: "#" },
      { label: "List View", href: "#" },
      { label: "Provider View", href: "#" },
    ],
  },
  {
    label: "My Appointments",
    icon: <EventNoteIcon />,
    children: [
      { label: "My Task", href: "#" },
      { label: "My Leaves", href: "#" },
    ],
  },
  {
    label: "Billing",
    icon: <ReceiptIcon />,
    children: [
      { label: "Manage Claims", href: "#" },
      { label: "Invoices", href: "#" },
    ],
  },
  {
    label: "Site Settings",
    icon: <SettingsIcon />,
    children: [
      { label: "Appointments", href: "#" },
      { label: "Billing & Payroll", href: "#" },
    ],
  },
  {
    label: "Clinical Settings",
    icon: <MedicalServicesIcon />,
    children: [
      { label: "Clinical Profiles", href: "#" },
      { label: "Programs", href: "#" },
    ],
  },
  {
    label: "Payroll",
    icon: <PaymentsIcon />,
    children: [
      { label: "Timesheet", href: "#" },
      { label: "Process Payroll", href: "#" },
    ],
  },
  { label: "Reports", icon: <AssessmentIcon />, href: "#" },
  { label: "Admin", icon: <AdminPanelSettingsIcon />, href: "#" },
];

/* ── Sub Menu Item ───────────────────────────────── */

type SubMenuItemProps = {
  item: MenuItemType;
};

function SubMenuItem({ item }: SubMenuItemProps) {
  const [open, setOpen] = useState<boolean>(false);
  const hasChildren = !!item.children?.length;

  return (
    <li className="submenu-item">
      <a
        href={item.href ?? "#"}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          if (hasChildren) {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
      >
        <span>-</span>
        <span>{item.label}</span>
        {hasChildren && <ExpandMoreIcon className="arrow" />}
      </a>

      {hasChildren && open && (
        <ul className="submenu">
          {item.children!.map((child) => (
            <SubMenuItem key={child.label} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

/* ── Top Menu Item ─────────────────────────────── */

type MenuItemProps = {
  item: MenuItemType;
};

function MenuItem({ item }: MenuItemProps) {
  const [open, setOpen] = useState<boolean>(false);
  const hasChildren = !!item.children?.length;

  return (
    <>
      <li className="menu-item">
        <a
          href={item.href ?? "#"}
          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
            if (hasChildren) {
              e.preventDefault();
              setOpen((prev) => !prev);
            }
          }}
        >
          <span className="menu-icon">{item.icon}</span>
          <span className="menu-label">{item.label}</span>
          {hasChildren && <ExpandMoreIcon className="arrow" />}
        </a>

        {hasChildren && open && (
          <ul className="submenu">
            {item.children!.map((child) => (
              <SubMenuItem key={child.label} item={child} />
            ))}
          </ul>
        )}
      </li>
      <li className="menu-separator" />
    </>
  );
}

/* ── Sidebar ───────────────────────────────────── */

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

  const searchRef = useRef<HTMLInputElement | null>(null);

  const visibleItems = search
    ? MENU_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(search.toLowerCase())
      )
    : MENU_ITEMS;

  return (
    <div className={`side-bar ${collapsed ? "collapsed" : ""}`}>
      {/* Collapse */}
      <div
        className="collapse-btn"
        onClick={() => setCollapsed((prev) => !prev)}
      >
        ⇆
      </div>

      {/* User */}
      <div className="sidebar-user">
        <div className="user-avatar">PD</div>
        <div className="user-info">
          <div className="user-name">Puneet Dhawan</div>
          <div className="user-role">Admin</div>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar-wrapper">
        <input
          ref={searchRef}
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
        />
        {search && (
          <span
            onClick={() => {
              setSearch("");
              searchRef.current?.focus();
            }}
          >
            ✕
          </span>
        )}
      </div>

      {/* Menu */}
      <ul>
        {visibleItems.map((item) => (
          <MenuItem key={item.label} item={item} />
        ))}
      </ul>
    </div>
  );
}