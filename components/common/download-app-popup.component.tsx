import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
// types
import type { FC } from "react";

// external component
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";

// icons
import { Download, X } from "lucide-react";

// const
import {
  HAS_DOWNLOAD_APP_SHOWN,
  PUBLIC_INFO_PAGE_PATHS,
} from "@/constants/common.constant";

// helpers
import { getAppDownloadUrl } from "@/helpers/common.helper";

// hooks
import useIsMobile from "@/hooks/common/use-is-mobile.hook";

const DownloadAppPopup: FC = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useRouter();
  const is_mobile = useIsMobile(768);
  const can_show = is_mobile && !PUBLIC_INFO_PAGE_PATHS.includes(pathname);

  useEffect(() => {
    if (!can_show || sessionStorage.getItem(HAS_DOWNLOAD_APP_SHOWN)) return;
    const timeout = setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timeout);
  }, [can_show]);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem(HAS_DOWNLOAD_APP_SHOWN, "true");
  };

  return (
    <Dialog
      open={open && can_show}
      onClose={handleClose}
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 flex items-end justify-center">
        <DialogPanel
          transition
          className="relative flex w-full flex-col items-center rounded-t-3xl bg-white px-6 pt-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-xl transition-transform duration-300 ease-out data-[closed]:translate-y-full"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-900 hover:text-gray-600"
          >
            <X className="size-7" />
          </button>

          <h3 className="text-center text-3xl leading-tight font-medium text-gray-900">
            Download App for
            <span className="text-brand-app block font-bold">
              Better Experience
            </span>
          </h3>

          <div className="relative -mx-6 mt-6 h-[min(50vw,50dvh)] self-stretch sm:hidden">
            <Image
              src="/components/common/app-preview.png"
              fill={true}
              sizes="100vw"
              className="object-cover object-top"
              alt="Shopinger app preview"
            />
          </div>

          <a
            href={getAppDownloadUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-md bg-[#7a0c1e] py-3 text-lg font-medium text-white hover:opacity-90"
          >
            <Download className="size-6" />
            Download App
          </a>

          <button
            type="button"
            onClick={handleClose}
            className="mt-4 text-base font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
          >
            Continue on Website
          </button>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default DownloadAppPopup;
