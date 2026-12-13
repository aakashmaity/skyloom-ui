import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChartTooltipContent, Attachment, Combobox, Confirmation, ContextUsage, Field, FieldDescription, FieldError, FieldLabel, InputGroup, InputGroupInput, NativeSelect, Sources, InlineCitation, Toggle, Trace, TraceStep, Tool, Terminal } from "../packages/sky-ui/src";

describe("foundation controls", () => {
  it("toggles with the keyboard and respects controlled and disabled state", async () => {
    const user = userEvent.setup(), change = vi.fn();
    const { rerender } = render(<Toggle onPressedChange={change}>Bold</Toggle>);
    await user.tab(); await user.keyboard(" ");
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("true");
    rerender(<Toggle pressed={false} onPressedChange={change}>Bold</Toggle>);
    await user.click(screen.getByRole("button"));
    expect(change).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("false");
    rerender(<Toggle disabled onPressedChange={change}>Bold</Toggle>);
    change.mockClear(); await user.click(screen.getByRole("button")); expect(change).not.toHaveBeenCalled();
  });
  it("preserves native form values, validation, labels, and described errors", async () => {
    const user = userEvent.setup();
    render(<form aria-label="Profile"><Field><FieldLabel htmlFor="site">Website</FieldLabel><InputGroup><InputGroupInput id="site" name="site" required aria-invalid aria-describedby="hint error" /></InputGroup><FieldDescription id="hint">Public address</FieldDescription><FieldError id="error">Required</FieldError></Field><NativeSelect name="environment" aria-label="Environment"><option value="dev">Development</option><option value="prod">Production</option></NativeSelect></form>);
    expect((screen.getByLabelText("Website") as HTMLInputElement).checkValidity()).toBe(false);
    await user.type(screen.getByLabelText("Website"), "example.com");
    await user.selectOptions(screen.getByLabelText("Environment"), "prod");
    const values = new FormData(screen.getByRole("form") as HTMLFormElement);
    expect(values.get("site")).toBe("example.com"); expect(values.get("environment")).toBe("prod");
  });
  it("filters a combobox, skips disabled options, submits values, and restores focus", async () => {
    const user = userEvent.setup();
    const options = [{ value: "fast", label: "Fast" }, { value: "blocked", label: "Blocked", disabled: true }, { value: "balanced", label: "Balanced", keywords: ["quality"] }];
    render(<form aria-label="Settings"><Combobox name="model" label="Model" options={options} /></form>);
    const trigger = screen.getByRole("button", { name: /Model:/ }); await user.click(trigger);
    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(new FormData(screen.getByRole("form") as HTMLFormElement).get("model")).toBe("balanced");
    await user.click(trigger); await user.type(screen.getByRole("combobox"), "quality");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.clear(screen.getByRole("combobox")); await user.type(screen.getByRole("combobox"), "missing");
    expect(screen.getByRole("status").textContent).toBe("No matching options");
    await user.keyboard("{Escape}"); await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
  it("keeps combobox selection controlled and ignores disabled and IME choices", async () => {
    const user = userEvent.setup(), change = vi.fn();
    render(<Combobox label="Model" value="fast" onValueChange={change} options={[{ value: "fast", label: "Fast" }, { value: "blocked", label: "Blocked", disabled: true }, { value: "balanced", label: "Balanced" }]} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Blocked" })); expect(change).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter", isComposing: true }); expect(change).not.toHaveBeenCalled();
    await user.click(screen.getByRole("option", { name: "Balanced" })); expect(change).toHaveBeenCalledWith("balanced");
    expect(screen.getByRole("button").textContent).toContain("Fast");
  });
});

describe("AI interface components", () => {
  it("expands activity steps with keyboard and retains controlled disclosure state", async () => {
    const user = userEvent.setup(), change = vi.fn();
    const { rerender } = render(<Trace><TraceStep title="Search" status="running">Found documentation</TraceStep></Trace>);
    await user.tab(); await user.keyboard("{Enter}"); expect(screen.getByText("Found documentation")).toBeTruthy();
    rerender(<Trace><TraceStep title="Search" open={false} onOpenChange={change}>Found documentation</TraceStep></Trace>);
    await user.click(screen.getByRole("button")); expect(change).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("false");
  });
  it("renders explicit approval decisions and disables actions while saving", async () => {
    const user = userEvent.setup(), approve = vi.fn(), deny = vi.fn();
    const { rerender } = render(<Confirmation title="Apply update?" onApprove={approve} onDeny={deny} />);
    await user.click(screen.getByRole("button", { name: "Deny" })); expect(deny).toHaveBeenCalledOnce(); expect(approve).not.toHaveBeenCalled();
    rerender(<Confirmation title="Apply update?" status="pending" onApprove={approve} onDeny={deny} />);
    await user.click(screen.getByRole("button", { name: "Approve" })); expect(approve).not.toHaveBeenCalled();
    rerender(<Confirmation title="Apply update?" status="approved" onApprove={approve} onDeny={deny} />);
    expect(screen.queryByRole("button")).toBeNull(); expect(screen.getByRole("status").textContent).toBe("Approved");
  });
  it("removes only the requested attachment", async () => {
    const user = userEvent.setup();
    function Example() { const [files, setFiles] = useState(["one.md", "two.md"]); return <>{files.map(name => <Attachment key={name} name={name} onRemove={() => setFiles(files.filter(file => file !== name))} />)}</>; }
    render(<Example />); await user.click(screen.getByRole("button", { name: "Remove one.md" }));
    expect(screen.queryByText("one.md")).toBeNull(); expect(screen.getByText("two.md")).toBeTruthy();
  });
  it("accepts local documentation paths for sources and citations", () => {
    const source = { url: "/docs/components/button" };
    render(<><Sources defaultOpen sources={[source, { url: "//example.com" }, { url: "/\\example.com" }]} /><InlineCitation source={source}>Read more</InlineCitation></>);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    for (const link of links) expect(link.getAttribute("href")).toBe(source.url);
  });
  it("deduplicates sources, filters non-web URLs, and labels external links", () => {
    render(<><Sources defaultOpen sources={[{ url: "https://example.com", title: "Reference" }, { url: "https://example.com/", title: "Reference" }, { url: "javascript:alert(1)" }, { url: "not a url" }, { url: "data:text/html,hello" }]} /><InlineCitation source={{ url: "javascript:alert(1)" }}>Unavailable</InlineCitation></>);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link").getAttribute("rel")).toContain("noopener");
    expect(screen.getByRole("link").textContent).toContain("opens in a new tab");
    expect(screen.getByRole("button").textContent).toBe("Sources (1)");
  });
  it("clamps context progress and shows unknown limits without invalid percentages", () => {
    const { rerender } = render(<ContextUsage usedTokens={200} maxTokens={100} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
    rerender(<ContextUsage usedTokens={NaN} maxTokens={0} />);
    expect(screen.getByRole("progressbar").hasAttribute("aria-valuenow")).toBe(false);
    expect(screen.getByText("Context limit unavailable")).toBeTruthy();
  });
  it("renders tool and terminal output as text without executing markup", () => {
    const output = '<script>alert("unsafe")</script>';
    const { container } = render(<><Tool title="Search" status="complete" output={output} defaultOpen /><Terminal output={output} /></>);
    expect(container.querySelector("script")).toBeNull(); expect(screen.getAllByText(output)).toHaveLength(2);
  });
});

it("supports the standalone tooltip used by Skyloom charts without a chart configuration", () => {
  const {rerender} = render(<ChartTooltipContent />);
  rerender(<ChartTooltipContent active label="Latency" payload={[{name:"Time", value:1234}]} />);
  expect(screen.getByText("Latency")).toBeTruthy();
  expect(screen.getByText("1,234")).toBeTruthy();
});
