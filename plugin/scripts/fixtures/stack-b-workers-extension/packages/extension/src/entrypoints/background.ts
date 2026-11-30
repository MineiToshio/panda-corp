import { fetchPrice } from "@/lib/api";

export default defineBackground(() => {
  browser.runtime.onMessage.addListener((message: { type: string; id: number }) => {
    if (message.type === "price") return fetchPrice(message.id);
    return undefined;
  });
});
