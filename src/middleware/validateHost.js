// middlewares/validateHost.js
export function validateHost(req, res, next) {
  const { username, password, name, email, phoneNumber } = req.body || {};

  if (!username || !password || !name || !email || !phoneNumber) {
    return res.status(400).json({
      error:
        "Missing required fields: username, password, name, email, phoneNumber",
    });
  }

  next(); // proceed to the router/service
}
