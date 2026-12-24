import "dotenv/config";
import { App } from "@slack/bolt";

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.event("member_joined_channel", async ({ event, say }) => {
  if (event.channel !== process.env.CHANNEL_ID) return;

  await say(
    `Welcome <@${event.user}>! This is my workshop where I share my daily life.`
  );
});

app.command("/isaac", async ({ ack, respond }) => {
  await ack();
  await respond("Hi! I like trail running, coding and building hardware.");
});

app.message(/trail|run|code|coding|hardware/i, async ({ message, client }) => {
  if (!("channel" in message) || !("ts" in message)) return;
  if (message.channel !== process.env.CHANNEL_ID) return;
  if ("bot_id" in message && message.bot_id) return;

  try {
    await client.reactions.add({
      channel: message.channel,
      timestamp: message.ts,
      name: "mountain",
    });
  } catch (error) {
    console.log(error);
  }
});

(async () => {
  await app.start(Number(process.env.PORT || 3000));
  console.log("Your Slack bot is running!");
})();