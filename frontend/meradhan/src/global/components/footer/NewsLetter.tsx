import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";

function NewsLetter() {
  return (
    <div style={{ background: "#e84c3d" }} className="py-12">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-center gap-5">
          <div className="text-white lg:flex-shrink-0">
            <h3 className="text-2xl">Stay up-to-date with market updates!</h3>
          </div>
          <div className="flex flex-col justify-center gap-2 text-white w-full">
            <div className="flex md:flex-row flex-col gap-3 w-full">
              <Input
                style={{ background: "#ffffff", color: "#000000" }}
                className="border-0 w-full lg:py-3 py-5 placeholder:text-gray-400 min-w-0"
                placeholder="Your Email ID"
              />
              <Button variant={`outlineLight`} className="px-8 text-white border-white hover:bg-white/10 flex-shrink-0">
                Subscribe
              </Button>
            </div>
            <p className="text-xs">
              By clicking on “Subscribe” button, I agree to MeraDhan’s Privacy
              Policy and Terms of Use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsLetter;
