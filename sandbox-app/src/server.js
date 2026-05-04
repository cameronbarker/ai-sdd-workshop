const http = require("http");
const { URL } = require("url");
const {
  ingestUsageEvent,
  invoicePreview,
  writeMockStripeInvoiceItem,
  getReconciliation,
  setFeatureFlag,
  getFeatureFlag
} = require("./services/store");

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => {
      data += chunk;
    });
    req.on("end", () => {
      if (!data) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function createServer() {
  return http.createServer(async (req, res) => {
    const method = req.method;
    const url = new URL(req.url, "http://localhost");

    try {
      if (method === "POST" && url.pathname === "/usage-events") {
        const body = await parseJsonBody(req);
        if (!body.accountId || !body.eventId || typeof body.units !== "number") {
          sendJson(res, 400, { error: "accountId, eventId, and numeric units are required" });
          return;
        }

        const result = ingestUsageEvent(body);
        sendJson(res, result.accepted ? 201 : 200, {
          status: result.accepted ? "accepted" : "deduped",
          ...result
        });
        return;
      }

      if (method === "GET" && url.pathname.startsWith("/invoice-preview/")) {
        const accountId = decodeURIComponent(url.pathname.replace("/invoice-preview/", ""));
        if (!accountId) {
          sendJson(res, 400, { error: "accountId is required" });
          return;
        }

        const flag = getFeatureFlag(accountId);
        if (flag === "off") {
          sendJson(res, 403, { error: "invoice preview feature disabled", flagState: flag });
          return;
        }

        const preview = invoicePreview(accountId);
        sendJson(res, 200, { flagState: flag, preview });
        return;
      }

      if (method === "POST" && url.pathname === "/mock-stripe/invoice-items") {
        const body = await parseJsonBody(req);
        if (!body.accountId || typeof body.amountCents !== "number") {
          sendJson(res, 400, { error: "accountId and numeric amountCents are required" });
          return;
        }

        const result = writeMockStripeInvoiceItem(body);
        sendJson(res, 201, result);
        return;
      }

      if (method === "GET" && url.pathname.startsWith("/reconciliation/")) {
        const accountId = decodeURIComponent(url.pathname.replace("/reconciliation/", ""));
        sendJson(res, 200, { accountId, logs: getReconciliation(accountId) });
        return;
      }

      if (method === "POST" && url.pathname === "/feature-flags") {
        const body = await parseJsonBody(req);
        if (!body.accountId || !["off", "limited", "on"].includes(body.state)) {
          sendJson(res, 400, { error: "accountId and state(off|limited|on) are required" });
          return;
        }
        setFeatureFlag(body.accountId, body.state);
        sendJson(res, 200, { accountId: body.accountId, flagState: body.state });
        return;
      }

      sendJson(res, 404, { error: "not_found" });
    } catch (err) {
      sendJson(res, 500, { error: err.message || "internal_error" });
    }
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => {
    process.stdout.write(`sandbox-app listening on ${port}\n`);
  });
}

module.exports = { createServer };
