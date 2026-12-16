import { initBotId } from "botid/client/core";

// Vercel BotID: attach bot-check headers to the contact form's enquiry
// request only. The route verifies them with checkBotId().
initBotId({
  protect: [{ path: "/api/enquiry", method: "POST" }],
});
