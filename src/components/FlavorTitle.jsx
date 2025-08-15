import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import React from "react";

const FlavorTitle = () => {
  useGSAP(() => {
    const firstTxtSplit = SplitText.create(".first-text-split h1", {
      type: "chars",
    });

    const secondTxtSplit = SplitText.create(".second-text-split h1", {
      type: "chars",
    });

    gsap.from(firstTxtSplit.chars, {
      yPercent: 200,
      ease: "power1.inOut",
      stagger: 0.02,
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 30%",
      },
    });

    gsap.to(".flavor-text-scroll", {
      ease: "circ.inOut",
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 10%",
      },
    });

    gsap.from(secondTxtSplit.chars, {
      yPercent: 200,
      ease: "power1.inOut",
      stagger: 0.02,
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 1%",
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    tl.to(".first-text-split", {
      xPercent: -24,
      ease: "power1.inOut",
    })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -16,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -14,
          ease: "power1.inOut",
        },
        "<"
      );
  });

  return (
    <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16 flavor-section">
      <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
        <h1>We have 6</h1>
      </div>
      <div
        style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
        className="flavor-text-scroll"
      >
        <div className="bg-mid-brown pb-5 2xl:pt-0 pt-3 2xl:px-5 px-3">
          <h2 className="text-milk">Freaking</h2>
        </div>
      </div>

      <div className="overflow-hidden 2xl:oy-0 py-3 second-text-split">
        <h1>delicious flavors</h1>
      </div>
    </div>
  );
};

export default FlavorTitle;
