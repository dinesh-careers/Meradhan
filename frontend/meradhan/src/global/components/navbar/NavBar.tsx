"use client";
import { userSessionStore } from "@/core/auth/userSessionStore";
import { ISessionResponse } from "@root/apiGateway";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import AuthActions from "./AuthActions";
import MobMenu from "./MobMenu";
import NavMenu from "./NavMenu";
import AccessibilityWidget from "../AccessibilityWidget";
function NavBar({
  session,
}: {
  session: ISessionResponse["responseData"] | null;
}) {
  // save data on session store
  const { setSession } = userSessionStore();

  useEffect(() => {
    setSession(session);
  }, [session, setSession]);

  return (
    <nav role="navigation" aria-label="Main navigation" className="top-0 right-0 left-0 z-50 sticky bg-white text-foreground shadow shadow-black/10 w-full h-16 md:h-18 overflow-visible meradhan-navbar">
      <div className="mx-auto px-4 h-full container overflow-visible">
        <div className="flex justify-between items-center h-full gap-2">
          {/* Logo */}
          <Link href={`/`} className="flex-shrink-0 meradhan-logo">
  <Image
    src={`/logo/mera-dhan-logo.svg`}
    width={400}
    height={200}
    alt="Meradhan"
    className="w-auto h-8 md:h-10 logo-default"
  />
  <Image
    src={`/logo/meradhan-logo-white.svg`}
    width={400}
    height={200}
    alt="Meradhan"
    className="w-auto h-8 md:h-10 logo-white"
  />
</Link>

          {/* Menu Items */}
         <div className="hidden lg:flex justify-center items-center gap-7 main-menu">
  <NavMenu />
  <AccessibilityWidget />
  <AuthActions session={session} />
</div>
          <div className="flex flex-shrink-0 items-center gap-4 lg:hidden">
            <AccessibilityWidget />
            <MobMenu session={session} />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
