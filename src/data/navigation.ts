import {
  AlertCircle,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  LayoutDashboard,
  ListChecks,
  Settings,
} from "lucide-react";
import type { NavItem, NavItemId } from '../utils/types/uiTypes'

export const mainNavItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "all-tasks", label: "All Tasks", icon: ListChecks },
  { id: "today", label: "Today", icon: CalendarDays },
  { id: "upcoming", label: "Upcoming", icon: CalendarClock },
  { id: "overdue", label: "Overdue", icon: AlertCircle },
  { id: "completed", label: "Completed", icon: CheckCircle2 },
];

export const settingsNavItem: NavItem = { id: "settings", label: "Settings", icon: Settings };

/** Bottom bar (tablet/mobile): three primary destinations, the rest live under "More". */
const bottomIds: NavItemId[] = ["dashboard", "all-tasks", "today"];

export const bottomNavItems: NavItem[] = mainNavItems.filter((item) => bottomIds.includes(item.id));

export const moreNavItems: NavItem[] = [
  ...mainNavItems.filter((item) => !bottomIds.includes(item.id)),
  settingsNavItem,
];
