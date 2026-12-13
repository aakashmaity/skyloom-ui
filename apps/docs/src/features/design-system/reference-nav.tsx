"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { cn, NativeSelect } from "skyloom-ui";
import { styleImport } from "./playground-model";
import { reference, sections, sectionTitles, type ReferenceEntry, type ReferenceSection } from "./reference";

export type ReferenceProps = { section?: ReferenceSection; entry?: ReferenceEntry };

export function ReferenceNav({ section, entry }: ReferenceProps) {
  const active = useRef<HTMLAnchorElement>(null);
  useEffect(() => { active.current?.scrollIntoView({ block: "nearest" }); }, [section, entry]);
  return <nav aria-label="Component reference" className="grid gap-panel">
    {(section ? [section] : sections).map(key => <details key={key} open={section === key} className="min-w-0">
      <summary className="sky-focus cursor-pointer list-none rounded-md px-control py-control text-caption font-medium text-muted-foreground hover:text-foreground">{sectionTitles[key]}</summary>
      <div className="grid justify-items-start gap-fine">
        {[{name: "Introduction", slug: ""}, ...reference[key]].map(item => {
          const current = section === key && (entry?.slug ?? "") === item.slug;
          return <Link key={item.slug} prefetch={false} ref={current ? active : null}
            aria-current={current ? "page" : undefined} href={"/docs/" + key + (item.slug ? "/" + item.slug : "")}
            className={cn("sky-focus flex h-reference-link items-center rounded-md border border-transparent p-control text-small font-medium hover:bg-sidebar-accent", current && "border-accent bg-accent text-sidebar-accent-foreground")}>{item.name}</Link>;
        })}
      </div>
    </details>)}
  </nav>;
}

export function ReferencePicker({ section, entry }: ReferenceProps) {

  return <NativeSelect aria-label="Open documentation" className="w-full"
    value={section ? section + (entry ? "/" + entry.slug : "") : ""}
    onChange={event => window.location.assign(event.target.value ? "/docs/" + event.target.value : "/#components")}>
    <option value="">Browse documentation</option>
    {sections.map(key => <optgroup key={key} label={sectionTitles[key]}>
      <option value={key}>{sectionTitles[key]} introduction</option>
      {reference[key].map(item => <option key={item.slug} value={key + "/" + item.slug}>{item.name}</option>)}
    </optgroup>)}
  </NativeSelect>;
}

export function ReferenceIntro({ section }: {section: ReferenceSection}) {
  return <div className="grid min-w-0 gap-panel">
    <p className="max-w-dialog-lg text-body leading-body text-muted-foreground">{section === "ai-elements"
      ? "Build chat interfaces, review agent activity and let people approve actions. These examples use local data. Supply your own model, streaming transport and authorization."
      : "Explore Skyloom components, compare variants and copy typed examples. Set your theme and density on the HTML element so overlays share them."}</p>
    <section className="grid min-w-0 gap-stack">
      <h2 className="text-title font-semibold">Installation</h2>
      <p className="text-label">Install <code>skyloom-ui</code> with your package manager. Add this import after your base styles in the global stylesheet.</p>
      <pre className="overflow-auto rounded-control bg-muted p-inline text-label"><code>{styleImport}</code></pre>
    </section>
    <div className="grid gap-control tablet:grid-cols-2">
      {reference[section].map(item => <Link key={item.slug} prefetch={false} href={"/docs/" + section + "/" + item.slug} className="sky-focus rounded-control border border-border p-inline text-label font-medium hover:bg-muted">{item.name}</Link>)}
    </div>
  </div>;
}
