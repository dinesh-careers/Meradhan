"use client";

import React from "react";
import Image from "next/image";
import { marked } from "marked";
import { cn } from "@/lib/utils";
import { sanitizeStrapiHTML } from "@/global/utils/html-sanitizer";

interface ChatMessagesProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chat: any[];
  loading?: boolean;
  bottomRef?: React.RefObject<HTMLDivElement>;
}

export default function ChatMessages({
  chat,
  loading = false,
}: ChatMessagesProps) {
  return (
    <div className="">
      {chat.map((message, idx) => (
        <div
          key={idx}
          className={`flex mb-3 ${
            message.person === "USER"
              ? "justify-end text-right"
              : "justify-start"
          }`}
        >
          <div className="">
            <p
              className={`mb-1 text-main font-medium ${
                message.person === "USER" ? "pr-0" : "pl-0"
              }`}
            >
              {message.person === "BOT" && (
                <Image
                  src="/static/dhangpt-border.svg"
                  alt="Meradhan"
                  width={23}
                  height={23}
                  className="inline-block mr-1 align-middle"
                />
              )}
              {message.person === "USER" ? "You" : "DhanGPT"}
            </p>

            {message.response.trim().length !== 0 && (
              <div
                className={cn(
                  `p-3 rounded-2xl`,
                  message.person === "USER"
                    ? "bg-muted text-foreground text-sm ml-auto"
                    : "bg-muted text-foreground article"
                )}
                dangerouslySetInnerHTML={{
                  __html: (() => {
                    const markdown = message.response || "";
                    const html = marked.parse(markdown);
                    // Ensure html is a string (not a Promise)
                    const htmlString = typeof html === "string" ? html : "";
                    return sanitizeStrapiHTML(htmlString);
                  })(),
                }}
              />
            )}
          </div>
        </div>
      ))}

      {loading && (
        <p className="mt-2">
          <Image
            src="/static/typing-texting.gif"
            width={50}
            height={50}
            alt="Meradhan"
            className="inline-block"
          />
        </p>
      )}
    </div>
  );
}
