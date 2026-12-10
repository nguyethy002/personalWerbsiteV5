// Tokyo adventure page (/adventure/tokyo): a Doraemon-inspired trip.
// Part one is the trip (Odaiba, the Fujiko F. Fujio Museum and Asakusa, Sept 2025);
// part two is through a second door: the childhood memories and every
// Doraemon met since. Captions are placeholders: rewrite them in your own words.
import odaiba from "../../assets/tokyo/odaiba.jpg";
import door from "../../assets/tokyo/door.jpg";
import reading from "../../assets/tokyo/reading.jpg";
import book from "../../assets/tokyo/book.jpg";
import spaghetti from "../../assets/tokyo/spaghetti.jpg";
import asakusa from "../../assets/tokyo/asakusa.jpg";
import asakusaBack from "../../assets/tokyo/asakusa-back.jpg";
import gate from "../../assets/tokyo/gate.jpg";
import lantern from "../../assets/tokyo/lantern.jpg";
import market from "../../assets/tokyo/market.jpg";
import shelf from "../../assets/tokyo/shelf.jpg";
import shelfTwo from "../../assets/tokyo/shelf-2.jpg";
import selfie from "../../assets/tokyo/selfie.jpg";
import shop from "../../assets/tokyo/shop.jpg";
import boba from "../../assets/tokyo/boba.jpg";
import calendar from "../../assets/tokyo/calendar.jpg";

export type TokyoScene = {
  src: string;
  jp: string;
  place: string;
  line: string; // caption under the photo
  alt: string;
  focus?: string; // CSS object-position for the crop
  wide?: boolean; // landscape photo, shown wide at 4:3
  pair?: { src: string; alt: string; focus?: string }; // a second photo beside it
};

export const TOKYO = {
  kicker: "Now exploring",
  title: "Dokodemo",
  jp: "どこでも",
  subtitle:
    "Tokyo, September 2025. Opened the door, and walked into a childhood favorite.",
  home: "then the door opened again, back to where it all started.",
  end: "close the door gently. it opens again whenever you want.",
};

export const HERO: TokyoScene = {
  src: odaiba,
  jp: "お台場",
  place: "odaiba",
  line: "day one in tokyo: sat down next to an old friend.",
  alt: "Thy on a bench beside a big Doraemon statue in Odaiba, making a peace sign",
};

export const TRIP: TokyoScene[] = [
  {
    src: door,
    jp: "扉",
    place: "the museum",
    line: "a pink door. of course i walked through it.",
    alt: "A pink door standing open inside the Fujiko F. Fujio Museum",
  },
  {
    src: reading,
    jp: "友達",
    place: "reading room",
    line: "finally met him in person, then found a book where the dinosaur jumps off the page.",
    alt: "Thy smiling next to a Doraemon statue in the museum reading room",
    pair: {
      src: book,
      alt: "A giant open manga book at the museum with a dinosaur popping out of the page",
    },
  },
  {
    src: spaghetti,
    jp: "昼ごはん",
    place: "museum café",
    line: "even the spaghetti had a story to tell.",
    alt: "A plate of spaghetti at the museum café with a character-shaped fork stand",
    wide: true,
  },
  {
    src: asakusa,
    pair: {
      src: asakusaBack,
      alt: "Thy from behind in a kimono with a yellow hair ribbon, climbing the temple steps",
    },
    jp: "浅草",
    place: "asakusa",
    line: "kimono day in asakusa. borrowed a little old tokyo for the afternoon.",
    alt: "Thy in a kimono on a street in Asakusa, with the five-story pagoda behind",
  },
  {
    src: lantern,
    pair: {
      src: gate,
      alt: "Thy in a kimono under a big red temple gate in Asakusa, looking up",
    },
    jp: "門",
    place: "the old gates",
    line: "same kimono, a few steps away: stone lanterns and red gates.",
    alt: "Thy in a kimono in front of a stone lantern in a small Asakusa garden",
  },
];

export const MEMORIES: TokyoScene[] = [
  {
    src: market,
    jp: "市場",
    place: "vietnam",
    line: "back home, every market has a wall of these.",
    alt: "A market stall in Vietnam stacked with colorful Doraemon toys",
  },
  {
    src: shelf,
    pair: {
      src: shelfTwo,
      alt: "Another shelf with Doraemon plushies and figures",
    },
    jp: "宝物",
    place: "my shelves",
    line: "the collection grows a little every year.",
    alt: "A shelf at home with Doraemon plushies next to a Rubik's cube",
  },
  {
    src: selfie,
    pair: {
      src: calendar,
      alt: "A Doraemon wall calendar hanging at home",
    },
    jp: "毎日",
    place: "every day",
    line: "on my wall, in my pocket, every single day.",
    alt: "Thy taking a selfie with a Doraemon phone case",
  },
  {
    src: shop,
    pair: { src: boba, alt: "A Doraemon statue in a California boba shop" },
    jp: "どこでも",
    place: "anywhere",
    line: "gift shops, boba shops: somehow he always gets there first.",
    alt: "A shop shelf full of Doraemon plushies, mugs and toy cars under blue posters",
  },
];

// Short lines between the memories, like notes found in a pocket
export const NOTES = [
  "grew up wishing for a pocket that held everything.",
  "some cartoons you watch. some you grow up with.",
  "still waiting for the door that goes anywhere.",
];
