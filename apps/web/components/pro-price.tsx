import { useLaunch } from "@/components/use-launch";
import { launchPrice, PRICING } from "@/constants";

/**
 * Personal's price for a Get Pro button's badge: the launch price with the
 * regular one struck through while the launch code lasts, else the regular.
 */
const ProPrice = () => {
  const { active } = useLaunch();
  return active ? (
    <>
      <s className="opacity-60">${PRICING.PERSONAL}</s>$
      {launchPrice(PRICING.PERSONAL)}
    </>
  ) : (
    <>${PRICING.PERSONAL}</>
  );
};

export { ProPrice };
