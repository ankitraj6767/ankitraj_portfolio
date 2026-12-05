import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("recruiter navigation and seven project case studies are reachable", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level:1 })).toContainText("I engineer systems");
  await page.getByRole("link", { name:"Explore my work" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  for (const path of ["about","experience","skills","achievements","architecture","github","lab","resume","contact","projects/nexora","projects/novamart","projects/nonveg-junction","projects/bites-box","projects/ledgerpro","projects/eduverse","projects/shophub","sitemap.xml","robots.txt"]) {
    expect((await request.get("/"+path)).status(), path).toBe(200);
  }
  await expect(page.getByRole("main")).toHaveCount(1);
  await page.getByRole("link", {name:"Engineering journal"}).click();
  await expect(page).toHaveURL(/\/writing$/);
  await page.getByRole("link", {name:"Reserve stock without overselling"}).click();
  await expect(page.getByRole("heading", {level:1})).toHaveText("Reserve stock without overselling");
  await page.getByRole("link", {name:"Why a transactional outbox is not exactly-once delivery"}).click();
  await expect(page.getByRole("heading", {level:1})).toContainText("transactional outbox");
  const legacy = await request.get("/projects/lifeops", {maxRedirects: 0});
  expect(legacy.status()).toBe(307);
  expect(legacy.headers()["location"]).toBe("https://portfolios-rho-rouge.vercel.app/projects/lifeops");
  const education = await request.get("/education", {maxRedirects: 0});
  expect(education.headers()["location"]).toBe("/about");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/writing/inventory-reservations");
  expect(sitemap).toContain("/writing/transactional-outbox");
});
test("keyboard palette, focus, theme, and system map work", async ({page}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-keyboard-ready","true");
  await page.keyboard.press(process.platform === "darwin" ? "Meta+k" : "Control+k");
  const input = page.getByRole("textbox", { name: "Filter sections" });
  await expect(input).toBeFocused();
  await input.fill("resume");
  await page.getByRole("dialog").getByRole("link", {name:/Résumé/}).click();
  await expect(page).toHaveURL(/\/resume$/);
  await page.getByRole("button",{name:"Toggle color theme"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  await page.getByRole("button",{name:"Database",exact:true}).click();
  await expect(page.getByText("Transactions protect invariants", {exact:false})).toBeVisible();
});
test("home has no viewport overflow across the supported device widths", async ({page}) => {
  for(const width of [320,375,390,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:850});
    await page.goto("/");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),String(width)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({width:390,height:850});
  await page.getByRole("button",{name:"Open navigation"}).click();
  await expect(page.getByRole("navigation",{name:"Mobile"}).getByRole("link",{name:"Contact"})).toBeVisible();
});
test("Axe finds no WCAG A/AA violations on launch routes in both themes", async ({page}) => {
  for (const path of ["/","/projects","/resume","/architecture","/lab","/contact","/writing","/writing/transactional-outbox"]) {
    await page.goto(path);
    const violations=(await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations;
    expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),path).toEqual([]);
  }
  await page.goto("/");
  await page.getByRole("button",{name:"Toggle color theme"}).click();
  const violations=(await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations;
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
});

test("project filtering and the interactive labs update on input", async ({page}) => {
  await page.goto("/projects");
  await page.getByRole("searchbox",{name:"Search projects"}).fill("Eduverse");
  await expect(page.getByRole("status")).toHaveText("1 project found");
  await expect(page.getByRole("heading",{name:"Eduverse"})).toBeVisible();
  await page.goto("/architecture");
  await page.getByRole("button",{name:"Advance one step",exact:false}).click();
  await expect(page.getByText("Step 2 /", {exact:false})).toBeVisible();
  await page.getByRole("button",{name:"Show failure path"}).click();
  await expect(page.getByText("Failure path:",{exact:true})).toBeVisible();
  await page.goto("/lab");
  for (const key of ["A","B","C","A","D"]) await page.getByRole("button",{name:"Access key "+key}).click();
  const slots = page.getByRole("list",{name:"Cache contents"}).locator("li");
  await expect(slots).toHaveText(["D","A","C"]);
  for(let request=0;request<6;request++) await page.getByRole("button",{name:"Send request"}).click();
  await expect(page.getByText(/5 allowed · 1 blocked/)).toBeVisible();
  await page.getByRole("button",{name:"Advance +1 s"}).click();
  await expect(page.getByText(/2\/5 tokens/)).toBeVisible();
});

test("the public résumé matches the latest edition and downloads as a PDF", async ({ page, request }) => {
  await page.goto("/resume");
  await expect(page.getByRole("heading", { name: "Ankit Raj", exact:true })).toBeVisible();
  await expect(page.getByText("Azure and CI/CD:")).toBeVisible();
  await expect(page.getByText("R.P.S. College (BSEB)")).toBeVisible();
  await expect(page.getByRole("link", { name:"ShopHub" })).toHaveAttribute("href", "/projects/shophub");
  expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
  const href = await page.getByRole("link", { name:"Download PDF" }).getAttribute("href");
  expect(href).toBe("/ankit-raj-resume.pdf");
  const pdf = await request.get(href!);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0,5).toString()).toBe("%PDF-");
});
