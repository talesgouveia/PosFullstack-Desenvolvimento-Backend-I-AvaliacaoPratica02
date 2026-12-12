var express = require('express');
var router = express.Router();

var controllerReserva =
  require('../controller/controllerReserva.js');

/* GET gerenciamento de reservas. */
router.get('/', controllerReserva.gerenciar);

/* GET formulário de realização de reserva. */
router.get('/criar/:id', controllerReserva.criar_get);

/* POST realização de reserva. */
router.post('/criar/:id', controllerReserva.criar_post);

/* GET alteração de status da reserva. */
router.get(
  '/status/:id/:status',
  controllerReserva.alterar_status
);

module.exports = router;