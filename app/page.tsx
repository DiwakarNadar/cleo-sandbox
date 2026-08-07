import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cleo Sandbox — Verified by Cleo",
};

export default function HomePage() {
  return (
    <main>
      <h1>Cleo Sandbox</h1>
      <p>
        This site exists so Cleo can push a change to a draft branch, build it on CI, and
        only open a production-targeted pull request once that build is green.
      </p>
    </main>
  );
}
