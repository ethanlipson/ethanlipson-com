"use client";

import PageTemplate from "@/src/components/pageTemplate";
import "../../globals.css";
import "katex/dist/katex.min.css";
import InfoBox from "@/src/components/infoBox";
import Latex from "react-latex-next";
import Link from "next/link";
import leftHalfPlane from "@/public/media/writing/exp-applications/left-half-plane.png";
import unitDisc from "@/public/media/writing/exp-applications/unit-disc.png";
import Image from "next/image";

export default function Writing() {
  return (
    <PageTemplate highlightWriting>
      <h3>Decomplexifying Complex Differentiation</h3>
      <h5>October 25, 2024</h5>
      <p>
        In the minds of most calculus practitioners, complex differentiation
        occupies an odd space. The rules are well-understood and behave like
        their counterparts in <Latex>$\mathbb R$</Latex>, like the power rule,
        the chain rule, the fundamental theorem of calculus, and so on. But
        unlike real calculus, complex calculus doesn't admit a clean
        representation with nice graphical intuitions. Most students learn the
        derivative as slope, but what's the slope of a complex function? What
        even is a complex derivative?
      </p>
      <h4>The Derivative as Sensitivity</h4>
      <p></p>
    </PageTemplate>
  );
}
