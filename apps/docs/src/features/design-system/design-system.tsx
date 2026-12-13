"use client";

import Link from "next/link";
import { ReferenceIntro, ReferenceNav, ReferencePicker, type ReferenceProps } from "./reference-nav";
import { reference, sectionTitles } from "./reference";
import { useEffect, useState, type CSSProperties } from "react";
import { ARROW_LEFT, ARROW_RIGHT, CHECK, CODE, COPY, MAGNIFYING_GLASS, STACK } from "skyloom-ui/imageConfig";
import { breakpoints, NativeSelect, Popover, PopoverContent, PopoverTrigger, Badge, Button, Card, EmptyState, Input, Label, ThemeControls, Separator, Tabs, TabsList, TabsTrigger, TabsContent, cn } from "skyloom-ui";
import { categories, type Category, type Example } from "./examples";
import { ComponentPlayground } from "./component-playground";
import { styleImport, usageSnippet } from "./playground-model";
import { playgrounds } from "./playgrounds";
import { catalog, exampleSource, findExample, optionLabel, type CatalogItem } from "./catalog";

function ExamplePicker({ item, selected, onChange }: { item: CatalogItem; selected: Example; onChange: (id: string) => void }) {
  if (item.options.length === 1) return null;
  return <label className="flex min-w-0 items-center gap-control text-caption text-muted-foreground">
    {item.id === "chart" ? "Dataset" : "Example"}
    <NativeSelect aria-label={item.name + " example"} className="text-foreground" value={selected.id} onChange={event => onChange(event.target.value)}>
      {item.options.map(option => <option key={option.id} value={option.id}>{optionLabel(item, option)}</option>)}
    </NativeSelect>
  </label>;
}

function ExampleCard({ item, initial }: { item: CatalogItem; initial: Example }) {
  const [selectedId, setSelectedId] = useState(initial.id);
  const example = item.options.find(option => option.id === selectedId) ?? initial;
  const [copyState, setCopyState] = useState("Copy code");
  const source = exampleSource(example);
  async function copy() {
    try { await navigator.clipboard.writeText(source); setCopyState("Copied"); }
    catch { setCopyState("Select the code to copy"); }
  }
  const [view, setView] = useState("preview");
  return <Card id={item.id} className={cn("ds-section min-w-0 gap-0 overflow-hidden py-0 shadow-none", view === "playground" && "tablet:col-span-2")}>
    <div className="flex items-start justify-between gap-control p-panel">
      <div className="min-w-0"><h3 className="text-body font-semibold">{item.name}</h3><p className="mt-control text-label leading-body text-muted-foreground">{example.description}</p></div>
      {item.options[0].isNew && <Badge variant="secondary">New</Badge>}
    </div>
    {item.options.length > 1 && <div className="px-panel pb-inline">
      <ExamplePicker item={item} selected={example} onChange={id => { setSelectedId(id); setCopyState("Copy code"); }} />
    </div>}
    <Tabs key={example.id} id={example.id === item.id ? undefined : example.id} value={view} onValueChange={setView}>
      <div className="px-panel"><TabsList aria-label={`${item.name} view`} className="w-fit bg-transparent p-0">
        <TabsTrigger value="preview" className="data-[state=active]:bg-secondary">Preview</TabsTrigger>
        <TabsTrigger value="playground" className="data-[state=active]:bg-secondary">Playground</TabsTrigger>
        <TabsTrigger value="code" className="data-[state=active]:bg-secondary"><span className="flex items-center gap-control"><CODE aria-hidden="true" className="shrink-0 size-icon" />Code</span></TabsTrigger>
      </TabsList></div>
      <TabsContent value="preview" className="m-0 p-panel"><div className="flex min-h-preview w-full items-center"><div className="w-full min-w-0"><example.Demo /></div></div></TabsContent>
      <TabsContent value="playground" className="m-0 p-panel"><ComponentPlayground name={example.name} definition={playgrounds[example.id]} /></TabsContent>
      <TabsContent value="code" className="m-0 p-panel">
        <div className="min-h-preview rounded-control bg-muted p-inline">
          <div className="mb-stack flex items-center justify-between gap-control"><span className="text-caption text-muted-foreground">Usage · TSX</span><Button size="sm" variant="ghost" onClick={copy}>{copyState === "Copied" ? <CHECK aria-hidden="true" className="shrink-0 size-icon" /> : <COPY aria-hidden="true" className="shrink-0 size-icon" />}<span aria-live="polite">{copyState}</span></Button></div>
          <pre tabIndex={0} aria-label={`${example.name} code`} className="sky-focus max-w-full overflow-x-auto text-caption leading-body"><code>{usageSnippet(source)}</code></pre>
        </div>
      </TabsContent>
    </Tabs>
    <div className="flex flex-wrap items-center justify-between gap-control bg-muted px-panel py-control text-caption text-muted-foreground"><span>{item.category}</span><code>skyloom-ui</code></div>
  </Card>;
}

const swatches = ["background", "foreground", "primary", "secondary", "muted", "accent", "border", "destructive", "success"];

export function DesignSystem({ section, entry }: ReferenceProps = {}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All components");
  const [linkedId, setLinkedId] = useState("");
  const [selected, setSelected] = useState<{ entry: string; option: string }>();
  useEffect(() => {
    if (section) return;
    function followLink() {
      const hash = window.location.hash.slice(1);
      const item = catalog.find(group => group.options.some(option => option.id === hash));
      if (!item) return;
      setQuery("");
      setCategory("All components");
      setLinkedId(hash);
      requestAnimationFrame(() => document.getElementById(item.id)?.scrollIntoView());
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, [section]);

  if (section) {
    const items = reference[section];
    const index = items.findIndex(item => item.slug === entry?.slug);
    const group = catalog.find(item => item.id === entry?.id);
    const example = group?.options.find(option => selected?.entry === entry?.id && option.id === selected?.option) ?? group?.options[0];
    const definition = example && playgrounds[example.id];
    const base = "/docs/" + section;
    const neighbors = [items[index - 1], items[index + 1]];
    return <div className="min-h-dvh">
      <header className="sticky top-0 z-(--sky-layer-local) bg-background">
        <div className="mx-auto flex min-h-header max-w-screen-2xl items-center justify-between gap-control px-page tablet:px-page-wide">
          <nav aria-label="Documentation" className="flex items-center gap-inline text-label font-medium tablet:gap-panel">
            <Link href="/" aria-label="Skyloom home" className="sky-focus flex items-center gap-control"><STACK className="size-icon" aria-hidden="true" /><span className="hidden tablet:inline">Skyloom</span></Link>
            <Link href="/docs/components" className="sky-focus hover:underline">Components</Link>
            <Link href="/docs/ai-elements" className="sky-focus hover:underline">AI Elements</Link>
          </nav>
          <Popover><PopoverTrigger asChild><Button variant="outline" size="sm">Theme</Button></PopoverTrigger>
            <PopoverContent align="end" className="w-preview-wide"><ThemeControls /></PopoverContent></Popover>
        </div>
      </header>
      <div className="mx-auto max-w-screen-2xl laptop:grid laptop:grid-cols-[var(--sky-reference-sidebar)_minmax(0,1fr)_var(--sky-reference-sidebar)]">
        <aside className="ds-sidebar sticky hidden self-start overflow-y-auto border-e border-border ps-field-xs pe-panel pt-row pb-page laptop:block"><ReferenceNav section={section} entry={entry} /></aside>
        <main className="mx-auto min-w-0 max-w-reference px-page pt-panel pb-page-wide tablet:px-0 laptop:w-full laptop:pt-tile">
          <div className="mb-stack laptop:hidden"><ReferencePicker section={section} entry={entry} /></div>
          <h1 className="mb-control text-reference-heading font-medium tracking-tight">{entry?.name ?? sectionTitles[section]}</h1>
          {entry && group && example && definition ? <>
            <p className="mb-field-xs text-body text-muted-foreground">{example.description}</p>
            <section id="preview" className="ds-section min-w-0">
              {group.options.length > 1 && <div className="mb-inline max-w-sm">
                <ExamplePicker item={group} selected={example} onChange={option => setSelected({ entry: entry.id, option })} />
              </div>}
              <Tabs key={example.id} defaultValue="preview">
                <TabsList variant="line" aria-label={entry.name + " view"}>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="playground">Playground</TabsTrigger>
                  <TabsTrigger value="code">Code</TabsTrigger>
                </TabsList>
                <TabsContent value="preview" className="mt-field-xs grid min-h-preview-wide min-w-0 grid-cols-1 place-items-center rounded-2xl border p-inline text-reference tablet:p-page-wide">
                  <div className={cn(
                    "grid w-full min-w-0 grid-cols-1 [&>*]:max-w-full",
                    !entry.previewWidth && "justify-items-center",
                    entry.previewWidth === "standard" && "max-w-sm",
                    section === "ai-elements" && "max-w-sm text-label",
                  )}>
                    {definition.render(definition.defaults)}
                  </div>
                </TabsContent>
                <TabsContent value="playground" className="mt-panel"><ComponentPlayground name={entry.name} definition={definition} /></TabsContent>
                <TabsContent value="code" className="mt-panel"><ReferenceCode code={definition.source(definition.defaults)} /></TabsContent>
              </Tabs>
            </section>
            <p className="mt-page-wide text-reference">{entry.note}</p>
            <section id="installation" className="ds-section mt-page-wide grid min-w-0 gap-inline">
              <h2 className="text-title font-medium tracking-tight">Installation</h2>
              <p className="text-reference">Install <code>skyloom-ui</code> with your package manager. Add this import after your base styles in the global stylesheet.</p>
              <ReferenceCode code={styleImport} />
            </section>
            <section id="usage" className="ds-section mt-page-wide grid min-w-0 gap-inline">
              <h2 className="text-title font-medium tracking-tight">Usage</h2>
              <ReferenceCode code={definition.source(definition.defaults)} />
            </section>
            <section id="variants" className="ds-section mt-page-wide grid min-w-0 gap-inline">
              <h2 className="text-title font-medium tracking-tight">Example options</h2>
              <dl className="divide-y">{definition.controls.map(control => <div key={control.key} className="grid grid-cols-[1fr_2fr] gap-stack py-inline text-label">
                <dt className="font-medium">{control.label}</dt>
                <dd className="flex flex-wrap gap-control">{control.options.map(option => <code key={option} className="rounded-md bg-muted px-control py-fine text-caption wrap-anywhere">{option}</code>)}</dd>
              </div>)}</dl>
            </section>
          </> : <ReferenceIntro section={section} />}
          <nav aria-label="Adjacent pages" className="mt-page-wide flex justify-between gap-inline border-t pt-panel text-label">
            {neighbors.map((neighbor, position) => neighbor ? <Link key={position} className="sky-focus inline-flex items-center gap-control hover:underline" href={base + "/" + neighbor.slug}>{position === 0 && <ARROW_LEFT className="rtl:-scale-x-100" />}{neighbor.name}{position === 1 && <ARROW_RIGHT className="rtl:-scale-x-100" />}</Link> : <span key={position} />)}
          </nav>
        </main>
        {entry && <aside className="ds-sidebar sticky hidden self-start gap-control px-page-wide pt-page-wide text-small text-muted-foreground laptop:grid">
          <span className="font-medium">On This Page</span>
          {["Preview", "Installation", "Usage", "Variants"].map(label => <a key={label} className="sky-focus hover:text-foreground" href={"#" + label.toLowerCase()}>{label}</a>)}
        </aside>}
      </div>
    </div>;
  }

  const filtered = catalog.flatMap(item => {
    if (category !== "All components" && item.category !== category) return [];
    const initial = (!query && item.options.find(option => option.id === linkedId)) || findExample(item, query);
    return initial ? [{ item, initial }] : [];
  });

  return <div className="min-h-dvh">
    <a href="#main" className="sky-focus sr-only focus:not-sr-only focus:block focus:p-panel">Skip to content</a>
    <header className="sticky top-0 z-(--sky-layer-local) bg-background">
      <div className="mx-auto flex min-h-header max-w-container flex-wrap items-center justify-between gap-stack px-page py-control tablet:px-page-wide">
        <a href="/" className="sky-focus flex items-center gap-inline rounded-control" aria-label="Sky UI design system"><span className="flex size-field items-center justify-center rounded-control bg-primary text-primary-foreground"><STACK aria-hidden="true" className="shrink-0 size-icon" /></span><span className="text-title font-semibold">sky<span className="text-muted-foreground"> / </span>ui</span><Badge variant="outline">0.1</Badge></a>
        <div className="flex min-w-0 flex-wrap items-center gap-control">
          <ThemeControls />
        </div>
      </div><Separator />
    </header>

    <div className="mx-auto flex max-w-container gap-page-wide px-page tablet:px-page-wide">
      <aside className="ds-sidebar sticky hidden w-sidebar shrink-0 self-start overflow-y-auto py-page-wide laptop:block">
        <nav aria-label="Design system navigation" className="grid gap-control">
          <p className="px-inline pb-control text-caption font-semibold text-muted-foreground">WORKSPACE</p>
          <a href="#overview" className="sky-focus rounded-control px-inline py-control text-label hover:bg-secondary">Overview</a>
          <a href="#tokens" className="sky-focus rounded-control px-inline py-control text-label hover:bg-secondary">Design tokens</a>
          <a href="/analytics" className="sky-focus rounded-control px-inline py-control text-label hover:bg-secondary">AI analytics dashboard</a>
          <ReferenceNav />
          <p className="px-inline pb-control pt-panel text-caption font-semibold text-muted-foreground">COMPONENT LIBRARY</p>
          {categories.map(item => <Button key={item} variant={category === item ? "secondary" : "ghost"} className="w-full justify-between px-inline" aria-pressed={category === item} onClick={() => { setCategory(item); document.getElementById("components")?.scrollIntoView(); }}><span>{item}</span><span className="text-caption text-muted-foreground">{item === "All components" ? catalog.length : catalog.filter(example => example.category === item).length}</span></Button>)}
          <Separator className="my-panel" />
          <p className="px-inline text-caption leading-body text-muted-foreground">Reusable components.<br />Made to feel like your product.</p>
        </nav>
      </aside>

      <main id="main" className="min-w-0 flex-1 py-page-wide">
        <section id="overview" className="ds-section py-panel">
          <div className="mb-panel flex flex-wrap items-center gap-control"><Badge variant="secondary"><span className="size-control rounded-full bg-primary" />The Sky UI collection</Badge><span className="text-caption text-muted-foreground">Open. Composable. Yours.</span></div>
          <h1 className="ds-heading font-semibold">Good interfaces start<br className="hidden tablet:block" /> with good foundations.</h1>
          <p className="mt-panel max-w-dialog text-body leading-body text-muted-foreground">A living library of thoughtful components. Explore the details, try the interactions, and build something that feels right.</p>
          <div className="mt-panel flex flex-wrap items-center gap-stack"><Button asChild><a href="#components">Explore components</a></Button><Button asChild variant="outline"><Link href="/docs/components">Component docs</Link></Button><Button asChild variant="outline"><Link href="/docs/ai-elements">AI Elements</Link></Button><Button variant="outline" asChild><a href="/analytics">Explore AI analytics</a></Button></div>
          <div className="mt-page-wide flex flex-wrap items-center gap-panel text-caption text-muted-foreground"><span><strong className="text-foreground">{catalog.length}</strong> component groups</span><span><strong className="text-foreground">4</strong> palettes / 3 themes + system</span><span>Mobile, tablet and laptop</span></div>
        </section>

        <Separator className="my-page-wide" />
        <section id="components" className="ds-section">
          <div className="mb-panel flex flex-col justify-between gap-stack tablet:flex-row tablet:items-center">
            <div><h2 className="text-title font-semibold">The component library</h2><p className="mt-control text-label text-muted-foreground">Open Playground to choose variants, compare states, and copy your configuration.</p></div>
            <div className="relative w-full tablet:w-preview-wide"><Label htmlFor="component-search" className="sr-only">Search components</Label><Input id="component-search" value={query} onChange={event => { setLinkedId(""); setQuery(event.target.value); }} placeholder="Search components…" className="pe-field" /><MAGNIFYING_GLASS aria-hidden="true" className="shrink-0 pointer-events-none absolute end-inline top-1/2 size-icon -translate-y-1/2 text-muted-foreground" /></div>
          </div>
          <div className="mb-stack laptop:hidden"><ReferencePicker /></div>
          <div className="mb-panel flex flex-wrap gap-control laptop:hidden" aria-label="Component categories">{categories.map(item => <Button key={item} size="sm" variant={category === item ? "secondary" : "ghost"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}</div>
          <p role="status" className="mb-stack text-caption text-muted-foreground">{filtered.length} of {catalog.length} components{category !== "All components" ? ` · ${category}` : ""}</p>
          {filtered.length ? <div className="grid items-start gap-panel tablet:grid-cols-2">{filtered.map(({ item, initial }) => <ExampleCard key={initial.id} item={item} initial={initial} />)}</div> : <Card><EmptyState title="No matching components" description="Try another name or explore a different category." action={<Button variant="outline" onClick={() => { setQuery(""); setCategory("All components"); }}>Clear filters</Button>} /></Card>}
        </section>

        <section id="tokens" className="ds-section mt-page-wide py-panel">
          <div className="mb-panel"><Badge variant="outline">Foundations</Badge><h2 className="mt-stack text-title font-semibold">One language. Every component.</h2><p className="mt-control text-label leading-body text-muted-foreground">Semantic tokens keep the details consistent. Switch themes above to see these roles adapt.</p></div>
          <div className="grid grid-cols-2 gap-stack tablet:grid-cols-3">{swatches.map(token => <Card key={token} className="overflow-hidden shadow-none"><div className="ds-swatch h-header" style={{ "--swatch": `var(--${token})` } as CSSProperties} /><div className="p-inline"><p className="text-label font-medium">{token}</p><code className="text-caption text-muted-foreground">--{token}</code></div></Card>)}</div>
          <div className="mt-panel grid gap-panel tablet:grid-cols-2"><Card className="p-panel shadow-none"><h3 className="font-semibold">Spacing & density</h3><p className="mt-control text-label leading-body text-muted-foreground">Controls, panels, and page layouts share semantic spacing. Comfortable by default, compact when you need it.</p><div className="mt-stack flex items-end gap-control" aria-label="Token spacing scale">{["h-control", "h-inline", "h-panel", "h-page-wide", "h-field-lg"].map(size => <span key={size} className={cn("w-inline rounded-control bg-primary", size)} />)}</div></Card><Card className="p-panel shadow-none"><h3 className="font-semibold">Built to fit</h3><p className="mt-control text-label leading-body text-muted-foreground">Mobile-first layouts grow at the tablet and laptop breakpoints. Touch targets stay usable, even with compact density.</p><div className="mt-stack flex flex-wrap gap-control"><Badge variant="secondary">Base · mobile</Badge><Badge variant="secondary">tablet · {breakpoints.tablet}</Badge><Badge variant="secondary">laptop · {breakpoints.laptop}</Badge></div></Card></div>
        </section>
        <footer className="mt-panel flex flex-wrap items-center justify-between gap-stack py-panel text-caption text-muted-foreground"><span>Skyloom UI</span><a className="sky-focus hover:text-foreground" href="#overview">Back to overview</a></footer>
      </main>
    </div>
  </div>;
}

function ReferenceCode({ code }: { code: string }) {
  const [label, setLabel] = useState("Copy");
  async function copy() {
    try { await navigator.clipboard.writeText(code); setLabel("Copied"); }
    catch { setLabel("Select code"); }
  }
  return <div className="relative min-w-0 rounded-xl bg-surface">
    <Button size="sm" variant="ghost" className="absolute end-control top-control" onClick={copy}>{label}</Button>
    <pre tabIndex={0} className="sky-focus max-w-full overflow-auto p-panel pe-toolbar text-small leading-relaxed"><code>{usageSnippet(code)}</code></pre>
  </div>;
}
