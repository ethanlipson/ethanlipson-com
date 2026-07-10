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
      <h3>Expected Value is Wrong, but Actually Right</h3>
      <h5>October 24, 2024</h5>
      <p>
        Throughout my time at university, I've seen a large number of math
        students, stats students, and self-proclaimed "rationalists" leverage
        the notion of <i>expected value</i> to make decisions in their everyday
        life. They also often claim to have a precise mathematical backing for
        their EV-based reasoning, citing the Law of Large Numbers or the Central
        Limit Theorem.
      </p>
      <p>
        The irony is, while EV is indeed useful in real life, those theorems are
        widely misunderstood and rarely apply in everyday situations. It's
        amusing to hear them invoked by people who claim to be mathematically
        precise in their lives :)
      </p>
      <h4>Expected Value</h4>
      <InfoBox title="The Strong Law of Large Numbers">
        <p>
          For a random variable <Latex>$X$</Latex> that takes on a finite number
          of values <Latex>{`$\\{x_1, \\ldots, x_n\\}$`}</Latex>, its expected
          value <Latex>$\mathbb E(X)$</Latex> is defined as
        </p>
        <Latex>{`$$\\sum_{k=1}^n x_k\\mathbb P(X = x_k)$$`}</Latex>
        <p>
          where <Latex>$\mathbb P(X = x_k)$</Latex> denotes the probability that{" "}
          <Latex>$X$</Latex> is equal to <Latex>$x_k$</Latex>.
          <sup>
            <a id="footnote-1-ref" href="#footnote-1">
              [1]
            </a>
          </sup>
        </p>
        <p>
          The Strong Law of Large Numbers (SLLN) states that, given an infinite
          sequence of random variables <Latex>$X_1, X_2, \ldots$</Latex> that
          are independent and identically distributed, their sample means
          converge to their common expected value.
          <sup>
            <a id="footnote-2-ref" href="#footnote-2">
              [2]
            </a>
          </sup>
        </p>
        <Latex>{`$$\\lim_{n \\to \\infty} \\frac1n\\sum_{k=1}^n X_k = \\mathbb E(X)$$`}</Latex>
        <p>
          Here, <Latex>$\mathbb E(X)$</Latex> is defined as the common expected
          value of <Latex>$X_1, X_2, \ldots$</Latex>
        </p>
      </InfoBox>
      <div className="flex flex-row justify-center">
        <div className="w-[90%] h-[1px] bg-gray-400 mt-4" />
      </div>
      <ol className="list-decimal flex flex-col gap-4 mx-8 text-sm">
        <li id="footnote-1">
          This is technically not the definition of expected value, but rather
          it follows from its true definition as an integral over a measure
          space. However, this is so commonly given as a definition, especially
          in statistics, that it's perfectly reasonable to do so here.{" "}
          <a href="#footnote-1-ref">&#8617;</a>
        </li>
        <li id="footnote-2">
          We actually need to define a more subtle notion of convergence for
          random variables, since they behave, well, randomly. For the Law of
          Large Numbers, we say that the sample means converge to{" "}
          <Latex>$\mathbb E(X)$</Latex> "almost surely", meaning with
          probability <Latex>$1$</Latex>. Of course, we may consider exceedingly
          improbable events like a coin landing on heads an infinite number of
          times, but in the long run, such events have probability{" "}
          <Latex>$0$</Latex>. <a href="#footnote-2-ref">&#8617;</a>
        </li>
      </ol>
    </PageTemplate>
  );
}
