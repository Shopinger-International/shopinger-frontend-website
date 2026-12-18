import { useLayoutEffect, useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
// types
import type { FC } from "react";

// local components
import SearchBar from "@/components/header/search-bar/search-bar.component";
import Cart from "@/components/common/icons/cart.icon";
import AccountDropdown from "@/components/header/account-dropdown.component";
import LocationTooltip from "@/components/header/location/location-tooltip.component";
import MobileHeader from "@/components/header/mobile-header.component";
import StoreClosedBanner from "@/components/header/store-closed-banner.component";

// icons
import { Menu, CircleUserIcon } from "lucide-react";

// hooks
import useCart from "@/hooks/axios/cart/use-cart.hook";
import { useMegaMenuContext } from "@/provider/mega-menu-provider";
import useIsMobile from "@/hooks/common/use-is-mobile.hook";
import useIsMounted from "@/hooks/common/use-is-mounted.hook";

// helpers
import { cn } from "@/lib/utils";

const updateVisibleHeaderHeight = (header: HTMLElement) => {
  const top_offset = parseFloat(header.style.top || "0") || 0;
  const search_block = document.getElementById(
    "mobile-header-search-container",
  )?.parentElement;
  const bottom =
    search_block && search_block.offsetHeight > 0
      ? search_block.offsetTop + search_block.offsetHeight
      : header.offsetHeight;
  document.documentElement.style.setProperty(
    "--header-visible-height",
    `${Math.max(0, bottom + top_offset)}px`,
  );
};

const Header: FC<{
  show_filter_sort_bar?: boolean;
  disable_side_filter?: boolean;
  is_bottom_navigation_showing: boolean;
}> = ({
  show_filter_sort_bar,
  disable_side_filter = false,
  is_bottom_navigation_showing,
}) => {
  const router = useRouter();
  const is_product_page =
    router.pathname.includes("/p/") || router.asPath.includes("/p/");
  const [showStickySearch, setShowStickySearch] = useState(false);

  const is_mounted = useIsMounted();
  const is_mobile = useIsMobile();
  const header_ref = useRef<HTMLElement>(null);
  const { openDrawer: openMegaMenuDrawer } = useMegaMenuContext();
  const { data: cart_details } = useCart();
  const total_cart_items = cart_details?.total_items ?? 0;
  const is_cart_disabled = total_cart_items < 1;
  const cartClassName =
    "hidden items-center gap-2 rounded-md bg-green-700 p-2 font-medium text-white lg:flex";
  const cartContent = (
    <>
      <Cart width={30} height={24} fill="white" />
      <div className="flex flex-col items-start">
        <span className="text-sm leading-none font-bold">
          {total_cart_items} item
        </span>
        {is_cart_disabled ? null : (
          <span className="text-sm font-semibold">
            ₹{cart_details?.total_amount ?? 0}
          </span>
        )}
      </div>
    </>
  );

  useEffect(() => {
    const searchElement = document.getElementById(
      "mobile-header-search-container",
    );

    if (!searchElement) return;

    const handleScroll = () => {
      const rect = searchElement.getBoundingClientRect();

      // Trigger 16px before the search container's border reaches the top.
      setShowStickySearch(rect.top <= 16);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        ref={header_ref}
        className={cn(
          "relative top-0 z-30 w-full transition-all duration-200 ease-in lg:top-(--app-strip-height)",
          is_product_page && "hidden lg:block",
          !is_mobile && "fixed",
        )}
        id="app-header"
      >
        <MobileHeader />

        {/* Desktop Store Closed Banner */}
        <div className="hidden lg:block">
          <StoreClosedBanner is_desktop_header />
        </div>
        <div className="bg-background-header hidden flex-col gap-1 px-4 py-1.5 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-8">
          {/* LEFT: Menu + Logo */}
          <div className="order-1 flex items-center gap-2">
            <button onClick={openMegaMenuDrawer}>
              <Menu className="inline h-6 w-6 text-white lg:hidden" />
            </button>
            {/** LOGO SECTION */}
            <Link
              href="/"
              title="Shopinger Home"
              aria-label="Shopinger Home"
              className="relative flex h-8 w-34 shrink-0 items-center justify-center lg:h-11 lg:w-48"
            >
              <Image
                src="/shopinger-logo.svg"
                alt="Shopinger"
                fill
                priority
                sizes="(max-width: 640px) 112px, (max-width: 1024px) 160px, 216px"
                className="object-contain"
              />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="ml-auto lg:hidden"
            >
              <CircleUserIcon
                aria-hidden={true}
                className="size-6 text-white"
              />
            </Link>
          </div>

          {/* CENTER: Location + Searchbar */}
          <div className="order-3 col-span-3 flex flex-col gap-2 lg:order-2 lg:col-span-1 lg:flex-row lg:items-center lg:gap-8">
            {is_mounted && (
              <LocationTooltip
                className={
                  is_mobile ? "flex lg:hidden" : "hidden shrink-0 lg:flex"
                }
              />
            )}

            <div className="flex w-full items-center gap-3">
              <SearchBar hide_submit_button={true} />
              {!is_bottom_navigation_showing && (
                <Link
                  href="/cart-checkout"
                  className="shrink-0 lg:hidden"
                  aria-label={`Cart with ${cart_details?.items.length ?? 0} items. Total ₹${cart_details?.total_amount ?? 0}. Go to checkout`}
                >
                  <span className="relative inline-block">
                    <Cart width={36} height={30} />

                    <span className="pointer-events-none absolute top-[35%] left-1/2 -translate-x-1/3 -translate-y-1/2 text-xs leading-none font-bold text-white">
                      {cart_details?.total_items ?? 0}
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT: Actions */}
          <div className="order-2 flex items-center justify-end gap-8 lg:order-3">
            <div className="hidden lg:inline">
              <AccountDropdown />
            </div>
            {is_cart_disabled ? (
              <div
                aria-disabled="true"
                className={`${cartClassName} cursor-not-allowed opacity-50`}
              >
                {cartContent}
              </div>
            ) : (
              <Link href="/cart-checkout" className={cartClassName}>
                {cartContent}
              </Link>
            )}
          </div>
        </div>

        {/* <CategorySection /> */}
      </header>

      <div
        aria-hidden={!showStickySearch}
        inert={!showStickySearch}
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-[#fff8eb] px-4 py-2 shadow-sm lg:hidden",
          "transform-gpu transition-[transform,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          showStickySearch
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0",
        )}
      >
        <SearchBar hide_submit_button={true} />
      </div>
    </>
  );
};

export default Header;
