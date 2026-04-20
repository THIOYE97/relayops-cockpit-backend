export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      message: "Validation échouée",
      errors: err.errors,
    });
  }

  return res.status(err.status || 500).json({
    message: err.message || "Erreur serveur",
  });
}