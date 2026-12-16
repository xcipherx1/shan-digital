"use client";

import SmoothScroll from "@/components/providers/SmoothScroll";
import Choreo from "./Choreo";

/** The premium layer, mounted once in the root layout so it never restarts between pages. */
export default function Premium() {
  return (
    <>
      <SmoothScroll />
      <Choreo />
    </>
  );
}
