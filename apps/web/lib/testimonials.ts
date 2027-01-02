/**
 * A reply to the v2 launch post, in its author's words:
 * https://x.com/alaymanguy/status/2135832396075618612
 */
interface Testimonial {
  name: string;
  /** On X; also names the avatar in public/testimonials. */
  handle: string;
  quote: string;
  /** The reply's post ID. */
  id: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    handle: "SwamiMalode",
    id: "2135834103895433527",
    name: "Swami",
    quote: "beautiful icons wow😍",
  },
  {
    handle: "saurra3h",
    id: "2135957368316031222",
    name: "Saurabh",
    quote: "looks clean lfg 🚀🚀🔥",
  },
  {
    handle: "michael_chomsky",
    id: "2135907918923055321",
    name: "Michael",
    quote: "incredible!",
  },
  {
    handle: "oiharshit",
    id: "2135842490607681997",
    name: "Harshit",
    quote: "Looks great, gonna try this",
  },
  {
    handle: "vedantdotrpm",
    id: "2135925108984471686",
    name: "Vedant",
    quote: "I love these icons",
  },
  {
    handle: "surajmaurya_m",
    id: "2135865324797038606",
    name: "Suraj",
    quote: "They look super clean daaammm",
  },
];

export { TESTIMONIALS };
export type { Testimonial };
