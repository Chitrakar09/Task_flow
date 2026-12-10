import { cn } from "../../lib/cn";
import { mainNavItems, settingsNavItem } from "../../data/navigation";
import type { NavItem,NavItemId } from "../../utils/types/uiTypes";
import { Logo } from "./Logo";

interface SidebarProps {
  activeId: NavItemId;
  onSelect: (id: NavItemId) => void;
}

const quickFilters = [
  { label: "Todo", dot: "bg-todo" },
  { label: "Ongoing", dot: "bg-ongoing" },
  { label: "Completed", dot: "bg-done" },
];

function SidebarLink({ item, active, onSelect }: { item: NavItem; active: boolean; onSelect: (id: NavItemId) => void }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
        active ? "bg-tint text-brand" : "text-muted hover:bg-tint hover:text-ink",
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      {item.label}
    </button>
  );
}

/** Desktop sidebar (lg and up). Hidden on smaller screens, where MobileNav is used. */
export function Sidebar({ activeId, onSelect }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-line bg-white lg:flex">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3">
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.id}>
              <SidebarLink item={item} active={activeId === item.id} onSelect={onSelect} />
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-5">
          <p className="px-3 text-xs font-medium text-muted">Quick filters</p>
          <ul className="mt-2 space-y-1">
            {quickFilters.map((filter) => (
              <li key={filter.label}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-tint hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  <span className={cn("h-2.5 w-2.5 rounded-full", filter.dot)} aria-hidden="true" />
                  {filter.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="space-y-3 border-t border-line p-1">
        <SidebarLink item={settingsNavItem} active={activeId === "settings"} onSelect={onSelect} />
      </div>
    </aside>
  );
}
