import { readFile } from "node:fs/promises";
import path from "node:path";
import { Metadata } from "next";
import { Markdown } from "@/components/1-atoms";

export const metadata: Metadata = {
  title: "HomeRower Privacy Policy | Hojoon Kim",
  description:
    "HomeRower collects no data. Learn what the app does with your keystrokes, settings, and optional iCloud backup.",
};

async function getPrivacyPolicy() {
  const filePath = path.join(
    process.cwd(),
    "data/homerower/privacy-policy.md",
  );
  return readFile(filePath, "utf8");
}

export default async function PrivacyPolicyPage() {
  const content = await getPrivacyPolicy();

  return (
    <article className="px-md lg:px-lg py-3xl mx-auto w-full max-w-[80ch]">
      <Markdown
        className={[
          "flex flex-col gap-md leading-relaxed",
          "[&_h1]:mb-md [&_h1]:text-balance",
          "[&_h2]:mt-xl [&_h2]:border-t [&_h2]:border-line-on-base [&_h2]:pt-xl",
          "[&_h3]:mt-md",
          "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-sm [&_ul]:pl-lg",
          "[&_li]:pl-xs [&_li]:marker:text-accent-text",
          "[&_strong]:font-bold",
          "[&_a]:text-accent-text [&_a]:underline [&_a]:underline-offset-4",
        ].join(" ")}
      >
        {content}
      </Markdown>
    </article>
  );
}
