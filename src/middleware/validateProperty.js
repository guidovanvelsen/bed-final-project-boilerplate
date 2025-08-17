// middlewares/validateReview.js
export function validateProperty(req, res, next) {
  const { hostId, title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating} = req.body || {};

  if ( !hostId || !title || !description || !location || !pricePerNight || !bedroomCount|| !bathRoomCount || !maxGuestCount||!rating) {
    return res.status(400).json({
      error:
        "Missing required fields: hostId, title, description, location, pricePerNight, bedroomCount, bathRoomCount, maxGuestCount, rating",
    });
  }

  next(); // proceed to the router/service
}
