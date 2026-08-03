export default async function handler(req, res) {
  // Dynamically import the ES Module Express app
  const { default: app } = await import("../backend/server.js");
  
  // Forward the request and response to your Express application
  return app(req, res);
}