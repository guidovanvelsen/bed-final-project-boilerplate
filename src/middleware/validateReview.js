// middlewares/validateReview.js
export function validateReview(req, res, next) {
  const { userId, propertyId, rating} = req.body || {};

  if (!userId || !propertyId || !rating) {
    return res.status(400).json({
      error:
        "Missing required fields: userID, propertyId, rating",
    });
  }

  next(); // proceed to the router/service
}
