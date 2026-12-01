import { test, expect } from "bun:test";
import { addUserApp, updateUserApp, deleteUserApp } from "../src/lib/app-actions";
test("all unsupported desktop mutations fail before database or identity calls", async () => {
  for (const operation of [() => addUserApp({ name: "Admin", url: "https://test.invalid", role: "admin" }),
    () => updateUserApp("fixture", {name:"Changed"}), () => deleteUserApp("fixture")]) {
    await expect(operation()).rejects.toThrow("temporarily unavailable");
  }
});
