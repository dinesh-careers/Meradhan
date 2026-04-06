"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import { accountMenuItems } from "./ActionSideBar";
import { cn } from "@/lib/utils"; // optional helper for class merging
import Link from "next/link";
import { memo } from "react";

function MobSideBar() {
  return (
    <Sheet>
      {/* Trigger Button (Visible only on Mobile) */}
      <SheetTrigger className="lg:hidden hover:bg-muted p-2 rounded-md transition cursor-pointer">
        <Menu className="" aria-label="Open menu" />
      </SheetTrigger>

      {/* Sidebar Content */}
      <SheetContent
        side="left"
        className={cn(
          "flex flex-col bg-popover shadow-lg p-0 border-none text-foreground"
        )}
      >
        {/* Header / Logo */}
        <SheetHeader className="flex items-start px-6 py-4 border-border border-b">
          <Image
            src={`/logo/mera-dhan-logo.svg`}
            width={160}
            height={50}
            alt="Meradhan"
            className="w-auto"
            style={{ height: "32px" }}
            priority
          />
        </SheetHeader>

        {/* Scrollable Menu */}
        <div className="flex-1 overflow-y-auto">
          <nav className="flex flex-col">
            {accountMenuItems.map((item, i) => (
              <Link
                href={item.href || "#"}
                key={i}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 cursor-pointer select-none",
                  "transition-all duration-200 hover:bg-muted active:bg-muted rounded-md"
                )}
              >
                <span className="flex justify-center items-center w-6">
                  {item.icon}
                </span>
                <span className="font-medium text-foreground text-sm">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-border border-t text-muted-foreground text-xs">
          © {new Date().getFullYear()} MeraDhan LLP. All Rights Reserved
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default memo(MobSideBar);
