exports.globalErrorhandling = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    apiResponse(res, 400, messages);
    // return res.status(400).json({ success: false, errors: messages });
  } else if (err.message) {
    apiResponse(res, 500, err.message);
    // return res.status(400).json({ success: false, message: err.message });
  } else {
    apiResponse(res, 500, "Something Went To Wrong");
    // return res
    //   .status(500)
    //   .json({ success: false, message: "something went to wrong" });
  }
};
