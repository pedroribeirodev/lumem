import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "lumem",
  eventKey: process.env.INNGEST_EVENT_KEY,
});
