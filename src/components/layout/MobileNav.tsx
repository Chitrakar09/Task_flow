import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "../../lib/cn";
import type { NavItem, NavItemId } from "../../utils/types/uiTypes";
import { mainNavItems, settingsNavItem } from "./Sidebar";
import { useNavigate } from "react-router";

interface MobileNavProps {
  activeId: NavItemId;
  onSelect: (id: NavItemId) => void;
}

/** True while the page is scrolling down; flips back as soon as the user scrolls up. */
function useHideOnScroll(): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 40) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(delta) > 8) {
        setHidden(delta > 0);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return hidden;
}

const itemBase =
  "flex h-12 shrink-0 items-center justify-center rounded-full px-3.5 transition-colors duration-300 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

const itemState = (active: boolean) =>
  active
    ? "bg-brand text-white shadow-card"
    : "text-muted hover:bg-tint hover:text-brand";

/** Label that slides open next to the icon of the active item only. */
function ItemLabel({
  active,
  children,
}: {
  active: boolean;
  children: string;
}) {
  return (
    <span
      className={cn(
        "overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 motion-reduce:transition-none",
        active ? "ml-2 max-w-28 opacity-100" : "ml-0 max-w-0 opacity-0",
      )}
    >
      {children}
    </span>
  );
}

/** Bottom bar (tablet/mobile): three primary destinations, the rest live under "More". */
const bottomIds: NavItemId[] = ["dashboard", "all-tasks", "today"];

export const bottomNavItems: NavItem[] = mainNavItems.filter((item) =>
  bottomIds.includes(item.id),
);

export const moreNavItems: NavItem[] = [
  ...mainNavItems.filter((item) => !bottomIds.includes(item.id)),
  settingsNavItem,
];

/**
 * Floating bottom navigation for tablet and mobile (below lg).
 * White capsule matching the site cards: icons only, with the active item expanded into a labelled pill.
 * Hides when scrolling down and returns when scrolling up.
 */
export function MobileNav({ activeId, onSelect }: MobileNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const scrolledDown = useHideOnScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const moreActive = moreNavItems.some((item) => item.id === activeId);
  const hidden = scrolledDown && !moreOpen;
  let navigate=useNavigate();

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const select = (id: NavItemId) => {
    onSelect(id);
    setMoreOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "fixed inset-x-0 z-40 flex justify-center px-4 transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden",
        hidden ? "translate-y-[160%]" : "translate-y-0",
      )}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
    >
      <div className="relative w-full max-w-sm">
        {moreOpen && (
          <ul
            id="more-menu"
            className="absolute bottom-full right-0 mb-3 w-56 space-y-1 rounded-2xl border border-line bg-white p-2 shadow-[0_8px_24px_rgba(23,32,51,0.12)]"
          >
            {moreNavItems.map(({ id, label, icon: Icon,route }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => {
                    select(id);
                    navigate(`/${route}`);
                  }}
                  aria-current={activeId === id ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                    activeId === id
                      ? "bg-tint text-brand"
                      : "text-ink hover:bg-tint",
                  )}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}

        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-full border border-line bg-white p-2 shadow-[0_8px_24px_rgba(23,32,51,0.14)]"
        >
          {bottomNavItems.map(({ id, label, icon: Icon,route }) => {
            const active = activeId === id;
            return (
              <button
                key={id}
                type="button"
               onClick={() => {
                    select(id);
                    navigate(`/${route}`);
                  }}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={cn(itemBase, itemState(active))}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <ItemLabel active={active}>{label}</ItemLabel>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-label="More"
            aria-expanded={moreOpen}
            aria-controls="more-menu"
            aria-current={moreActive ? "page" : undefined}
            className={cn(itemBase, itemState(moreActive))}
          >
            <MoreHorizontal className="h-5 w-5 shrink-0" aria-hidden="true" />
            <ItemLabel active={moreActive}>More</ItemLabel>
          </button>
        </nav>
      </div>
    </div>
  );
}
