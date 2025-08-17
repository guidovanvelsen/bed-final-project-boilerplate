// middlewares/validateLogin.js
export function validateLogin(req, res, next) {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({
      error:
        "Missing required fields: username, password",
    });
  }

  next(); // proceed to the router/service
}
