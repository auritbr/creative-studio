import type { ReactNode } from "react";
import { StaffLines } from "@/components/music/Shapes";
import { Container } from "./ui";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-navy-deep text-paper relative isolate overflow-hidden pt-40 pb-20">
        <StaffLines flow className="text-gold/30 absolute inset-x-0 bottom-0 -z-10 h-48 w-full" />
        <Container className="max-w-4xl">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="text-paper/85 mt-5 max-w-2xl text-lg">{intro}</p>
        </Container>
      </section>
      <section className="bg-paper py-16 lg:py-24">
        <Container className="[&_h2]:text-navy [&_p]:text-foreground/85 [&_li]:text-foreground/85 max-w-3xl [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2:first-child]:mt-0 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </Container>
      </section>
    </>
  );
}
