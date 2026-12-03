"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  PenLine,
  Search,
  X,
} from "lucide-react";
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";
import SearchOverlay from "./SearchOverlay";
import { getDisplayName, getInitials } from "../../utils/format";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { DUR, EASE_OUT, SPRING } from "../../utils/motion";
import styles from "./navbar.module.css";

const links = [
  { id: 1, title: "Home", url: "/" },
  { id: 2, title: "Blog", url: "/blog" },
  { id: 3, title: "Portfolio", url: "/portfolio" },
  { id: 4, title: "About", url: "/about" },
  { id: 5, title: "Contact", url: "/contact" },
];

const Navbar = () => {
  const session = useSession();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Menus are keyed to the route they were opened on, so navigating closes
  // them without an effect that writes state.
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const [profile, setProfile] = useState({ open: false, path: pathname });
  const menuOpen = menu.open && menu.path === pathname;
  const profileOpen = profile.open && profile.path === pathname;
  const profileRef = useRef(null);

  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const toggleMenu = () => setMenu({ open: !menuOpen, path: pathname });
  const toggleProfile = () => setProfile({ open: !profileOpen, path: pathname });

  const isAuthenticated = session.status === "authenticated";
  const user = session.data?.user;
  const userName = getDisplayName(user?.name || user?.email);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!profileOpen) return;

    const closeProfile = () =>
      setProfile((prev) => ({ ...prev, open: false }));

    const onPointerDown = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        closeProfile();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeProfile();
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [profileOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const isActive = (url) =>
    url === "/" ? pathname === "/" : pathname.startsWith(url);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
        data-open={menuOpen ? "true" : "false"}
      >
        <nav className={`${styles.inner} container`} aria-label="Primary">
          <Link href="/" className={styles.logo} aria-label="Writely home">
            Writely<span className={styles.logoDot}>.</span>
          </Link>

          <ul className={styles.links}>
            {links.map((link) => {
              const active = isActive(link.url);
              return (
                <li key={link.id} className={styles.linkItem}>
                  <Link
                    href={link.url}
                    className={`${styles.link} ${
                      active ? styles.linkActive : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.title}
                    {active ? (
                      <motion.span
                        layoutId={reduce ? undefined : "navIndicator"}
                        className={styles.indicator}
                        transition={
                          reduce ? { duration: 0 } : SPRING
                        }
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Search stories"
              title="Search stories"
            >
              <Search size={17} strokeWidth={2} aria-hidden="true" />
            </button>

            <DarkModeToggle />

            {isAuthenticated ? (
              <div className={styles.profile} ref={profileRef}>
                <button
                  type="button"
                  className={styles.profileButton}
                  onClick={toggleProfile}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                >
                  <span className={styles.avatar} aria-hidden="true">
                    {getInitials(userName)}
                  </span>
                  <span className={styles.profileName}>{userName}</span>
                  <ChevronDown
                    size={14}
                    className={`${styles.chevron} ${
                      profileOpen ? styles.chevronOpen : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {profileOpen ? (
                    <motion.div
                      className={styles.menu}
                      role="menu"
                      initial={
                        reduce ? false : { opacity: 0, y: -8, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                      transition={reduce ? { duration: 0 } : SPRING}
                    >
                      <div className={styles.menuHeader}>
                        <span className={styles.menuName}>{userName}</span>
                        {user?.email ? (
                          <span className={styles.menuEmail}>
                            {user.email}
                          </span>
                        ) : null}
                      </div>
                      <Link href="/dashboard" className={styles.menuItem} role="menuitem">
                        <LayoutDashboard size={15} aria-hidden="true" />
                        Dashboard
                      </Link>
                      <Link href="/posts" className={styles.menuItem} role="menuitem">
                        <FileText size={15} aria-hidden="true" />
                        My posts
                      </Link>
                      <Link
                        href="/blog/create"
                        className={styles.menuItem}
                        role="menuitem"
                      >
                        <PenLine size={15} aria-hidden="true" />
                        Write a story
                      </Link>
                      <button
                        type="button"
                        className={`${styles.menuItem} ${styles.menuDanger}`}
                        onClick={() => signOut({ callbackUrl: "/" })}
                        role="menuitem"
                      >
                        <LogOut size={15} aria-hidden="true" />
                        Sign out
                      </button>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/dashboard/login"
                className={`btn btnPrimary btnSm ${styles.signIn}`}
              >
                Sign in
              </Link>
            )}

            <Link href="/blog/create" className={`btn btnOutline btnSm ${styles.write}`}>
              <PenLine size={15} aria-hidden="true" />
              Write
            </Link>

            <button
              type="button"
              className={`${styles.iconButton} ${styles.menuToggle}`}
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              className={styles.mobilePanel}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduce ? 0 : DUR.fast, ease: EASE_OUT }}
            >
              <ul className={styles.mobileLinks}>
                {links.map((link, index) => (
                  <motion.li
                    key={link.id}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.4,
                      delay: reduce ? 0 : 0.05 * index,
                      ease: EASE_OUT,
                    }}
                  >
                    <Link
                      href={link.url}
                      className={`${styles.mobileLink} ${
                        isActive(link.url) ? styles.mobileLinkActive : ""
                      }`}
                    >
                      {link.title}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className={styles.mobileActions}>
                {isAuthenticated ? (
                  <>
                    <Link href="/dashboard" className="btn btnPrimary">
                      Dashboard
                    </Link>
                    <Link href="/posts" className="btn btnOutline">
                      My posts
                    </Link>
                    <button
                      type="button"
                      className={`btn btnGhost ${styles.mobileSignOut}`}
                      onClick={() => signOut({ callbackUrl: "/" })}
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <Link href="/dashboard/login" className="btn btnPrimary">
                    Sign in
                  </Link>
                )}
                <Link href="/blog/create" className="btn btnOutline">
                  Write a story
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
};

export default Navbar;
