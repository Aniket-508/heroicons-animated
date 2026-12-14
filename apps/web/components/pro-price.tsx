import { PRICING, REGULAR_PRICING } from "@/constants";

/** Personal's price for a Get Pro button's badge: the launch price, the regular one struck through. */
const ProPrice = () => (
  <>
    <s className="opacity-60">${REGULAR_PRICING.PERSONAL}</s>${PRICING.PERSONAL}
  </>
);

export { ProPrice };
