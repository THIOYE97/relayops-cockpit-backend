export function ok(res, data, status = 200) {
  return res.status(status).json(data);
}

export function fail(message, status = 400) {
  const err = new Error(message);
  err.status = status;
  throw err;
}