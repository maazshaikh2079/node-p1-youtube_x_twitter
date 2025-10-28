const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    // next is not needed here
    // Note: req, res, next - parameters are extracted from passed function `requestHandler`
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };

/*
// Note: use this further projects
// const asyncHandler = (func) => { async () => {} };  OR ->
const asyncHandler = (func) => async (req, res, next) => {
  // Note: req, res, next - parameters are extracted from passed function `func`
  try {
    await func(req, res, next);
  } catch (error) {
    res.status(err.code || 500).json({
      success: false,
      message: err.message,
    });
  }
};

export { asyncHandler };
*/
