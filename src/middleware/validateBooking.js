// middlewares/validateBooking.js
export function validateBooking(req, res, next) {
  const {
    userId,
    propertyId,
    checkinDate,
    checkoutDate,
    numberOfGuests,
    totalPrice,
    bookingStatus,
  } = req.body || {};

  if (
    !userId || 
    !propertyId || 
    !checkinDate || 
    !checkoutDate || 
    !numberOfGuests || 
    !totalPrice || 
    !bookingStatus) {
    return res.status(400).json({
      error:
        "Missing required fields: userID, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus",
    });
  }

  next(); // proceed to the router/service
}
