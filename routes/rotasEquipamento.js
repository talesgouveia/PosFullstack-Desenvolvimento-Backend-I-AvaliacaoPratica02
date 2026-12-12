var express = require('express');
var router = express.Router();

var controllerEquipamento =
  require('../controller/controllerEquipamento.js');

/* GET detalhes do equipamento. */
router.get('/detalhes/:id', controllerEquipamento.detalhes);

/* GET alteração de quantidade disponível. */
router.get('/quantidade/:id', controllerEquipamento.quantidade_get);

/* POST alteração de quantidade disponível. */
router.post('/quantidade/:id', controllerEquipamento.quantidade_post);

/* GET dashboard de equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

module.exports = router;