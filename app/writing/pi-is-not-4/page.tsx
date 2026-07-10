"use client";

import PageTemplate from "@/src/components/pageTemplate";
import "../../globals.css";
import "katex/dist/katex.min.css";
import InfoBox from "@/src/components/infoBox";
import Latex from "react-latex-next";
import visualProof from "@/public/media/writing/pi-is-not-4/visual-proof.png";
import nonUniform1 from "@/public/media/writing/pi-is-not-4/non-uniform-1.png";
import nonUniform2 from "@/public/media/writing/pi-is-not-4/non-uniform-2.png";
import nonUniform3 from "@/public/media/writing/pi-is-not-4/non-uniform-3.png";
import convergence from "@/public/media/writing/pi-is-not-4/convergence.png";
import pointwise from "@/public/media/writing/pi-is-not-4/pointwise.png";
import monomials from "@/public/media/writing/pi-is-not-4/monomials.png";
import Image from "next/image";

export default function Writing() {
  return (
    <PageTemplate highlightWriting>
      <h3>Pi is NOT Equal to Four</h3>
      <h5>October 31, 2024</h5>
      <p>
        There's a "proof" of <Latex>$\pi = 4$</Latex> that makes the rounds
        online every once in a while. It's best conveyed visually:
      </p>
      <div className="flex justify-center">
        <Image
          src={visualProof}
          alt="visual-proof"
          className="w-1/3 min-w-[18rem]"
        />
      </div>
      <p>
        The setup involves a square with an inscribed circle, which have
        perimeters <Latex>$4$</Latex> and <Latex>$\pi$</Latex> respectively. We
        repeatedly "fold" the square inwards towards the circle; in particular,
        the length of the square path doesn't change, since the lines always
        remain rectilinear. After many iterations of this process, the square
        path eventually coincides with the circle, thus their lengths must be
        equal. <Latex>$\pi = 4$</Latex>!
      </p>
      <p>
        Out of all the clickbait fake math proofs you'll find on your aunt's
        Facebook page, this is an especially interesting one since most people,
        even most engineers and math students, don't know what the error is. The
        best they can say is "well, obviously that's not true", but it's tough
        to identify exactly where we made a mistake.
      </p>
      <h4>A Naive Solution</h4>
      <p>First off, let's clear up two possible explanations:</p>
      <ol className="list-decimal ml-8">
        <li>Yes, the outer path does always maintain a length of 4.</li>
        <li>Yes, the outer path does actually converge to the circle.</li>
      </ol>
      <p>
        If we want to understand what the problem is, we're going to need to
        restate the problem more precisely. First, we need to come up with a
        mathematical definition of a path:
      </p>
      <InfoBox title="Paths">
        <p>
          A <i>path</i> is defined as a continuous map{" "}
          <Latex>$P: [0, 1] \to \mathbb R^2$</Latex>.
        </p>
        <ol className="list-disc ml-8">
          <li>
            <Latex>$P(0)$</Latex> and <Latex>$P(1)$</Latex> are the start and
            end of the path
          </li>
          <li>
            Sliding <Latex>$t$</Latex> along the interval{" "}
            <Latex>$[0, 1]$</Latex> moves <Latex>$P(t)$</Latex> along the path
          </li>
          <li>
            Two paths can trace out the same line but move at different speeds,
            making them distinct
          </li>
        </ol>
        <p>
          In general, a path can map into any space, but today we only care
          about <Latex>$\mathbb R^2$</Latex>.
        </p>
      </InfoBox>
      <p>
        Great, now we've got a precise formulation of a path. How does this help
        us solve our problem?
      </p>
      <p>
        Remember back to your vector calculus course, were you learned how to
        compute the length of a path. If <Latex>$\mathrm ds$</Latex> is a small
        length component of the path <Latex>$P$</Latex>, then the total length
        of the path is the sum of all <Latex>$\mathrm ds$</Latex> along the
        path. That is,
      </p>
      <Latex>{`$$\\mathrm{Length}(P) = \\int_P \\mathrm ds$$`}</Latex>
      <p>
        Concise, but not super helpful. Instead, if we rewrite{" "}
        <Latex>$\mathrm ds$</Latex> as
      </p>
      <Latex>{`$$\\sqrt{\\mathrm dx^2 + \\mathrm dy^2} = \\sqrt{\\left(\\frac{\\mathrm dx}{\\mathrm dt}\\right)^2+\\left(\\frac{\\mathrm dy}{\\mathrm dt}\\right)^2}\\mathrm dt$$`}</Latex>
      <p>
        we can see that the righthand expression is simply{" "}
        <Latex>{`$\\left|\\frac{\\mathrm dP}{\\mathrm dt}\\right|\\mathrm dt$`}</Latex>
        , so we can rewrite our path length formula as
      </p>
      <Latex>{`$$\\mathrm{Length}(P) = \\int_0^1 |P'(t)|\\mathrm dt$$`}</Latex>
      <p>
        Much better! This formula provides us with a deep insight: if we want
        the path lengths to converge, then we need the derivatives to converge.
        So it appears we've arrived at a solution to our problem, just make sure
        the derivatives converge, right? Sadly, not quite. Take a look at the
        following sequence of paths:
      </p>
      <div className="flex justify-center items-center">
        <Image
          src={nonUniform1}
          alt="Non-uniform convergence, slide 1"
          className="w-1/4 min-w-[5rem]"
        />
        <Latex>$\longrightarrow$</Latex>
        <Image
          src={nonUniform2}
          alt="Non-uniform convergence, slide 2"
          className="w-1/4 min-w-[5rem]"
        />
        <Latex>$\longrightarrow$</Latex>
        <Image
          src={nonUniform3}
          alt="Non-uniform convergence, slide 3"
          className="w-1/4 min-w-[5rem]"
        />
      </div>
      <p>
        As we can see, both the path and its derivative are converging to the
        straight-line path, but the lengths don't appear to be, since there'll
        always be that spike at the end. Ugh! We were so close!!
      </p>
      <h4>What Do We Mean by "Converge"?</h4>
      <InfoBox title="Convergence of Reals">
        <p>
          A sequence of real numbers <Latex>$(a_n)$</Latex> is said to converge
          to a limit <Latex>$L$</Latex> if the sequence eventually gets very
          close to <Latex>$L$</Latex>, and stays there. By "very close", we mean
          that for any error bound <Latex>$\varepsilon$</Latex>, the distance
          between <Latex>$a_n$</Latex> and <Latex>$L$</Latex> eventually stays
          less than <Latex>$\varepsilon$</Latex>.
        </p>
        <div className="flex justify-center">
          <Image
            src={convergence}
            alt="Convergence"
            className="w-2/3 min-w-[18rem]"
          />
        </div>
      </InfoBox>
      <p>
        It's a relatively intuitive idea: a sequence converges to a limit if it
        gets really close and stays close. So far, we've been casually throwing
        around the word "convergence" for a sequence of paths/functions, but
        it's worth stopping for a moment to ask, what do we actually mean by a
        sequence of functions converging? What does it mean for two paths to be
        "close"?
      </p>
      <p>
        The most direct way to think about this is called{" "}
        <i>pointwise convergence:</i> a sequence of paths converges if every
        point in the path converges. You can think of it like we're following
        the journey of each individual point to its destination.
      </p>
      <div className="flex justify-center">
        <Image
          src={pointwise}
          alt="Pointwise convergence"
          className="w-1/3 min-w-[18rem] mr-[5%]"
        />
      </div>
      <p>
        In the above picture, each dot individually moves towards the diagonal
        line, and as a result, we can say that the dotted paths converge to the
        diagonal. In mathematical terms, we say that a sequence of paths{" "}
        <Latex>$P_1, P_2, \ldots$</Latex> converges to <Latex>$P$</Latex> if,
        for each <Latex>$t \in [0, 1]$</Latex>, the sequence of points{" "}
        <Latex>$P_1(t), P_2(t), \ldots$</Latex> converges to{" "}
        <Latex>$P(t)$</Latex>.
      </p>
      <p>
        And although pointwise converge is indeed meaningful, it fails to
        consider the path as a whole, which leads to some problems. Namely, it
        doesn't guarantee that every part of the path converges "at the same
        speed". A good example is the pointwise convergence of the functions{" "}
        <Latex>$x^n$</Latex> on the interval <Latex>$[0, 1)$</Latex>.
      </p>
      <div className="flex justify-center">
        <Image
          src={monomials}
          alt="Pointwise convergence of monomials"
          className="w-2/3 min-w-[18rem]"
        />
      </div>
      <p>
        For any particular <Latex>$x \in [0, 1)$</Latex>, it's clear that{" "}
        <Latex>$x^n \to 0$</Latex> as <Latex>$n \to \infty$</Latex>. But for{" "}
        <Latex>$x$</Latex> close to 1, they begin to converge very slowly. When{" "}
        <Latex>$n = 100$</Latex>, some points of the function are still very far
        from zero.
      </p>
    </PageTemplate>
  );
}
