import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, expect, it, beforeEach, afterEach } from "vitest";
import App from "../App";

describe("App navigation", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    window.history.pushState({}, "", "/");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("renders Home page at / and navigates to Services, ServiceDetail, About, and Contact", () => {
    act(() => {
      root.render(<App />);
    });

    expect(container.textContent).toContain("USHA PATTA");
    expect(container.textContent).toContain("My Services & Programs");

    const findNavLink = (label: string) =>
      Array.from(container.querySelectorAll("header nav a")).find(
        (el) => el.textContent?.trim() === label
      ) as HTMLAnchorElement | undefined;

    // Click Services in Navbar -> ServicesPage
    const servicesLink = findNavLink("Services");
    expect(servicesLink).toBeDefined();
    act(() => {
      servicesLink!.click();
    });
    expect(window.location.pathname).toBe("/services");
    expect(container.textContent).toContain("Turn Your Passion Into");
    expect(container.textContent).toContain("7 Core Pathways to");

    // Click View Full Details -> ServiceDetailPage
    const detailBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("View Full Details")
    );
    expect(detailBtn).toBeDefined();
    act(() => {
      detailBtn!.click();
    });
    expect(window.location.pathname).toBe("/services/mind-empowerment-meditation");
    expect(container.textContent).toContain("Back to All Services");

    // Click Services again in Navbar -> ServicesPage
    act(() => {
      findNavLink("Services")!.click();
    });
    expect(window.location.pathname).toBe("/services");
    expect(container.textContent).toContain("7 Core Pathways to");

    // Click About in Navbar -> AboutPage
    act(() => {
      findNavLink("About")!.click();
    });
    expect(window.location.pathname).toBe("/about");
    expect(container.textContent).toContain("The Mind Behind The Movement");

    // Click Contact in Navbar -> ContactPage
    act(() => {
      findNavLink("Contact")!.click();
    });
    expect(window.location.pathname).toBe("/contact");
    expect(container.textContent).toContain("Direct WhatsApp");
  });
});
