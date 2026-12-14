import { useEffect, useState } from "react";

interface LaunchState {
  /** Whether the launch price applies: until the code is known to be used up. */
  active: boolean;
  /** Licences left at the launch price; null until /api/launch answers. */
  remaining: number | null;
}

// One request per page, however many prices show the offer.
let request: Promise<number | null> | undefined;
const loadRemaining = () => {
  request ??= fetch("/api/launch")
    .then((response) =>
      response.ok
        ? (response.json() as Promise<{ remaining: number | null }>)
        : { remaining: null }
    )
    .then(({ remaining }) => remaining)
    // Unknown: the offer still shows, as checkout still tries the code.
    .catch(() => null);
  return request;
};

/** Whether the launch price is on: until /api/launch reports the code used up. */
const useLaunch = (): LaunchState => {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let current = true;
    loadRemaining()
      .then((left) => {
        if (current) {
          setRemaining(left);
        }
        return left;
      })
      // Unreachable: loadRemaining resolves a failure to null.
      .catch(() => null);
    return () => {
      current = false;
    };
  }, []);

  return { active: remaining !== 0, remaining };
};

export { useLaunch };
export type { LaunchState };
