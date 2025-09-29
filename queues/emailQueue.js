const sentEmail = require("../helpers/sentEmail");
const Queue = require("bull");
const emailQueue = new Queue("emailQueue", {
  redis: { port: 6379, host: "127.0.0.1" },
});

emailQueue.process(async (job) => {
  await sentEmail(job.data);
});

module.exports = emailQueue;
