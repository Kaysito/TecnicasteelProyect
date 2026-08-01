function success(res, data, mensaje = 'Operación exitosa', status = 200) {
  return res.status(status).json({ mensaje, data })
}

function error(res, mensaje = 'Error interno', status = 500, detalles = null) {
  const body = { mensaje }
  if (detalles) body.detalles = detalles
  return res.status(status).json(body)
}

module.exports = { success, error }
