import { expect, test, vi } from "vitest";

// A file of its own, as the first copy has to be loaded into a page that has none.
test("the first copy registers the card and its editor, lists it in the picker and logs its version", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);

    await import("../src/fingrid-card");

    expect(customElements.get("fingrid-card")).toBeDefined();
    expect(customElements.get("fingrid-card-editor")).toBeDefined();
    const registry = window as unknown as { customCards?: { type: string }[] };
    expect(registry.customCards?.filter((card) => card.type === "fingrid-card")).toEqual([
        {
            type: "fingrid-card",
            name: "Fingrid",
            description: expect.any(String),
            documentationURL: "https://github.com/jesmak/fingrid#fingrid-card",
            preview: true,
        },
    ]);
    expect(info).toHaveBeenCalledTimes(1);
    expect(info.mock.calls[0]?.[0]).toContain("FINGRID-CARD");
});
