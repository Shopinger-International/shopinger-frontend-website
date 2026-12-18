import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
// types
import type { FC } from "react";

// icons
import { X } from "lucide-react";

// const
import {
  HAS_DOWNLOAD_APP_STRIP_CLOSED,
  PUBLIC_INFO_PAGE_PATHS,
} from "@/constants/common.constant";

// helpers
import { getAppDownloadUrl } from "@/helpers/common.helper";

const DownloadAppStrip: FC = () => {
  const [show, setShow] = useState(false);
  const { pathname } = useRouter();

  useEffect(() => {
    setShow(!sessionStorage.getItem(HAS_DOWNLOAD_APP_STRIP_CLOSED));
  }, []);

  if (!show || PUBLIC_INFO_PAGE_PATHS.includes(pathname)) return null;

  const handleClose = () => {
    setShow(false);
    sessionStorage.setItem(HAS_DOWNLOAD_APP_STRIP_CLOSED, "true");
  };

  return (
    <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-3 py-2 md:hidden">
      <button
        type="button"
        aria-label="Close"
        onClick={handleClose}
        className="shrink-0 text-gray-500 hover:text-gray-700"
      >
        <X className="size-5" />
      </button>

      <div className="relative size-9 shrink-0">
        <Image
          src="/Shopinger-Cart-Icon.svg"
          fill={true}
          sizes="36px"
          className="object-contain"
          alt="Shopinger"
        />
      </div>

      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-sm font-semibold text-gray-900">
          Shopinger App
        </p>
        <p className="truncate text-xs text-gray-600">
          Download for a better experience
        </p>
      </div>

      <a
        href={getAppDownloadUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-brand shrink-0 rounded-md px-4 py-1.5 text-sm font-medium text-white hover:opacity-90"
      >
        Download
      </a>
    </div>
  );
};

export default DownloadAppStrip;
