// types
import type { FC } from "react";

// local components
import FooterSocial from "@/components/footer/footer-social.component";
import FooterAppLinks from "@/components/footer/footer-app-links.component";

const FooterAddress: FC = () => {
  return (
    <>
      {/* Registered Address */}
      <div className="col-span-2 space-y-3 lg:col-span-1">
        <h4 className="text-sm font-semibold text-background-foreground uppercase">
          Registered Office Address
        </h4>

        <address className="text-sm text-background-foreground/75 not-italic">
          Shopinger International Private Limited
          <br />
          Bharvaliya Bujurg,
          <br />
          Taramandal, Gorakhpur,
          <br />
          Uttar Pradesh – 273015, India
        </address>
        <p className="text-sm font-medium text-background-foreground/75">
          GSTIN: 09ABPCS7248K1CR
        </p>
      </div>
      {/* Corporate Address */}
      <div className="col-span-2 space-y-3 lg:col-span-1">
        <h4 className="font-semibold text-background-foreground uppercase">
          Corporate Office Address
        </h4>

        <address className="text-sm font-medium text-background-foreground/75 not-italic">
          Shopinger International Private Limited
          <br />
          T-344, West Patel Nagar, New Delhi – 110008
        </address>

        <p className="text-sm font-medium text-background-foreground/75">
          CIN: U47912UP2025PTC219935
        </p>
        <p className="text-sm font-medium text-background-foreground/75">
          GSTIN: 07ABPCS7248K1ZK
        </p>

        <FooterSocial />
        <FooterAppLinks />
      </div>
    </>
  );
};
export default FooterAddress;
