"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, ClipboardList, Menu, Tags, X } from "lucide-react";

import { signOutAction } from "@/app/(app)/actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: BarChart3,
  },
  {
    href: "/movements",
    label: "Inventory",
    icon: ClipboardList,
  },
  {
    href: "/products",
    label: "Produk",
    icon: Boxes,
  },
  {
    href: "/categories",
    label: "Kategori",
    icon: Tags,
  },
];

function formatDisplayName(userName: string | null | undefined, userEmail: string) {
  if (userName?.trim()) return userName.trim();

  const localPart = userEmail.split("@")[0] ?? "User";
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function SidebarContent({
  displayName,
  initials,
  pathname,
  userEmail,
  onNavigate,
}: {
  displayName: string;
  initials: string;
  pathname: string | null;
  userEmail: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="rounded-md border border-border/60 bg-muted/20 px-3 py-3">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tracking-tight text-foreground ring-1 ring-border/60">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold tracking-tight text-foreground">
              {displayName}
            </div>
            <div className="truncate text-xs text-muted-foreground">{userEmail}</div>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      <nav className="flex flex-col gap-1" aria-label="Navigasi utama">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors",
                active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icon className="size-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <Separator className="my-4" />
        <form action={signOutAction}>
          <Button type="submit" variant="outline" className="w-full justify-center">
            Keluar
          </Button>
        </form>
      </div>
    </>
  );
}

export function AppSidebar({
  userEmail,
  userName,
}: {
  userEmail: string;
  userName?: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const displayName = formatDisplayName(userName, userEmail);
  const initials = getInitials(displayName);
  const currentLabel =
    navItems.find((item) => pathname === item.href || pathname?.startsWith(item.href + "/"))?.label ??
    "Nonahau Stock";

  useEffect(() => {
    if (!mobileOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/95 px-4 backdrop-blur lg:hidden">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Buka menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Menu />
        </Button>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">Nonahau Stock</p>
          <p className="truncate text-xs text-muted-foreground">{currentLabel}</p>
        </div>

        <div
          aria-hidden="true"
          className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tracking-tight text-foreground ring-1 ring-border/60"
        >
          {initials}
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-border/60 bg-background px-4 py-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold tracking-tight text-foreground">Nonahau Stock</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Tutup menu"
                onClick={() => setMobileOpen(false)}
              >
                <X />
              </Button>
            </div>

            <SidebarContent
              displayName={displayName}
              initials={initials}
              pathname={pathname}
              userEmail={userEmail}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      ) : null}

      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col overflow-y-auto border-r border-border/60 bg-background px-4 py-5 lg:flex">
        <SidebarContent
          displayName={displayName}
          initials={initials}
          pathname={pathname}
          userEmail={userEmail}
        />
      </aside>
    </>
  );
}
