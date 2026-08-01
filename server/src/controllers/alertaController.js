const Alerta = require('../models/Alerta')
const { success, error } = require('../utils/response')

exports.listar = async (req, res) => {
  try {
    await Alerta.generarAlertasVencidas()
    const leida = req.query.leida === 'true'
    const alertas = await Alerta.findAll(leida)
    success(res, alertas)
  } catch (err) {
    error(res, 'Error al listar alertas', 500, err.message)
  }
}

exports.marcarLeida = async (req, res) => {
  try {
    await Alerta.marcarLeida(req.params.id)
    success(res, null, 'Alerta marcada como leída')
  } catch (err) {
    error(res, 'Error al marcar alerta', 500, err.message)
  }
}

exports.contarNoLeidas = async (req, res) => {
  try {
    const total = await Alerta.countNoLeidas()
    success(res, { total })
  } catch (err) {
    error(res, 'Error al contar alertas', 500, err.message)
  }
}
