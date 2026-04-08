import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { memo } from "react";
import { FaInstagramSquare } from "react-icons/fa";
import {
  FaFacebook,
  FaLinkedin,
  FaLocationDot,
  FaPinterest,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

function Footer({ lightModded }: { lightModded?: boolean }) {
  return (
    <footer role="contentinfo" aria-label="Site footer">
      <div className={cn("bg-muted py-12", lightModded && "bg-background")}>
        <div className={!lightModded ? "container" : "px-8"}>
          <p
            className={cn(
              "lg:px-28 text-sm text-center",
              lightModded && "lg:px-0"
            )}
          >
            Disclaimer : Fixed returns do not constitute guaranteed or assured returns. Investments in corporate debt securities, municipal debt securities/securitised debt instruments are subject to credit risks, market risks and default risks including delay and/or default in payment. Read all the offer related documents carefully
            {" "}
            MeraDhan is a platform providing access to fixed income products and related information. We do not provide investment advisory services. Users are requested to make investment decisions based on their own assessment or consult their financial advisor.
          </p>

          <div
            className={cn(
              "grid lg:grid-cols-2 mt-14",
              lightModded && "border-t border-border pt-7"
            )}
          >
            <div className="flex flex-col gap-6">
              <h2 className="text-xl">MeraDhan</h2>
              <ul className="flex gap-2 text-primary text-xl">
                <li>
                  <Link
                    href="https://www.facebook.com/MeraDhanCo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors duration-200 inline-flex items-center justify-center p-2"
                    title="Facebook"
                    aria-label="Facebook"
                  >
                    <FaFacebook aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.instagram.com/meradhan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors duration-200 inline-flex items-center justify-center p-2"
                    title="Instagram"
                    aria-label="Instagram"
                  >
                    <FaInstagramSquare aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://in.pinterest.com/meradhanco/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors duration-200 inline-flex items-center justify-center p-2"
                    title="Pinterest"
                    aria-label="Pinterest"
                  >
                    <FaPinterest aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.linkedin.com/company/meradhan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors duration-200 inline-flex items-center justify-center p-2"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://x.com/MeraDhanCo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary transition-colors duration-200 inline-flex items-center justify-center p-2"
                    title="Twitter (X)"
                    aria-label="Twitter (X)"
                  >
                    <FaXTwitter aria-hidden="true" />
                  </Link>
                </li>
              </ul>
              <div className="flex flex-col gap-3">
                <div className="flex gap-4 text-sm">
                  <div className="mt-1 w-4">
                    <FaLocationDot size={16} aria-hidden="true" />
                  </div>
                  <p>
                    BondNest Capital India Securities Private Limited <br /> D
                    2703, Ashok Tower, Dr SSR Road, Parel (East) <br /> Mumbai -
                    400012, Maharashtra
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm flx">
                  <div className="w-4">
                    <MdEmail size={16} aria-hidden="true" />
                  </div>
                  <p>contact@meradhan.co</p>
                </div>
              </div>
            </div>

            <div className="gap-5 grid lg:grid-cols-3 mt-5">
              <div>
                <h3 className="font-base text-lg">Explore</h3>
                <ul className="flex flex-col gap-3 mt-3 text-sm">
                  <li>
                    <Link
                      href="/bonds"
                      title="Bond Directory"
                      aria-label="Bond Directory"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Bond Directory
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/docs/Investor-Charter.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Investor Charter"
                      aria-label="Investor Charter"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Investor Charter
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/docs/Regulatory-Disclosure.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Regulatory Disclosure"
                      aria-label="Regulatory Disclosure"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Regulatory Disclosure
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/docs/Investor-Grievance-Redressal-Mechanism.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Investor Grievance"
                      aria-label="Investor Grievance"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Investor Grievance
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-base text-lg">Company</h3>
                <ul className="flex flex-col gap-3 mt-3 text-sm">
                  <li>
                    <Link
                      href="/about-us"
                      title="About Us"
                      aria-label="About Us"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/partners-and-distributors"
                      title="Partners & Distributors"
                      aria-label="Partners & Distributors"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Partners & Distributors
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/disclaimer"
                      title="Disclaimer"
                      aria-label="Disclaimer"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Disclaimer
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact-us"
                      title="Contact Us"
                      aria-label="Contact Us"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-base text-lg">Resources</h3>
                <ul className="flex flex-col gap-3 mt-3 text-sm">
                  {/* <li>
                    <Link
                      href="/blog"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Blog
                    </Link>
                  </li> */}
                  {/* <li>
                    <Link
                      href="/news"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      News
                    </Link>
                  </li> */}
                  {/* <li>
                    <Link
                      href="/economic-calendar"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Economic Calendar
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      href="/glossary"
                      title="Glossary"
                      aria-label="Glossary"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      Glossary
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faqs"
                      title="FAQs"
                      aria-label="FAQs"
                      className="hover:text-secondary transition-colors duration-200"
                    >
                      FAQs
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={!lightModded ? "container" : "border-t px-8 border-border"}
      >
        <div className="flex md:flex-row flex-col justify-center md:justify-between items-center md:items-center gap-2 py-6 text-sm">
          <p>© {new Date().getFullYear()} MeraDhan. All Rights Reserved</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              title="Privacy Policy"
              aria-label="Privacy Policy"
              className="hover:text-secondary transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              title="Terms of Use"
              aria-label="Terms of Use"
              className="hover:text-secondary transition-colors duration-200"
            >
              Terms of Use
            </Link>
            <Link
              href="/cookie-policy"
              title="Cookie Policy"
              aria-label="Cookie Policy"
              className="hover:text-secondary transition-colors duration-200"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
