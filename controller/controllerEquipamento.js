const Equipamento =
  require('../model/modelosNaoRelacional.js');

exports.detalhes = async function (req, res) {
  const id = req.params.id;
  const equipamento = await Equipamento.findById(id);

  const contexto = {
    titulo_pagina: 'Detalhes do Equipamento',
    equipamento: equipamento
  };

  res.render('detalhesEquipamento', contexto);
};

exports.quantidade_get = async function (req, res) {
  const id = req.params.id;

  const equipamento = await Equipamento.findById(
    id,
    'nome quantidade_disponivel'
  );

  const contexto = {
    titulo_pagina: 'Alteração de Quantidade Disponível',
    equipamento: equipamento
  };

  res.render('alteraQuantidade', contexto);
};

exports.quantidade_post = async function (req, res) {
  const id = req.params.id;
  const nova_quantidade =
    Number(req.body.quantidade_disponivel);

  await Equipamento.updateOne(
    { _id: id },
    { quantidade_disponivel: nova_quantidade }
  );

  res.redirect('/equipamento/detalhes/' + id);
};

exports.dashboard = async function (req, res) {
  const total = await Equipamento.countDocuments({});

  const indisponiveis = await Equipamento.countDocuments({
    quantidade_disponivel: 0
  });

  const baixa_disponibilidade =
    await Equipamento.countDocuments({
      quantidade_disponivel: {
        $gt: 0,
        $lt: 3
      }
    });

  const disponiveis_3_ou_mais =
    await Equipamento.countDocuments({
      quantidade_disponivel: { $gte: 3 }
    });

  const audio = await Equipamento.countDocuments({
    categoria: 'AUDIO'
  });

  const video = await Equipamento.countDocuments({
    categoria: 'VIDEO'
  });

  const informatica = await Equipamento.countDocuments({
    categoria: 'INFORMATICA'
  });

  const contexto = {
    titulo_pagina: 'Dashboard de Equipamentos',
    total,
    indisponiveis,
    baixa_disponibilidade,
    disponiveis_3_ou_mais,
    audio,
    video,
    informatica
  };

  res.render('dashboard', contexto);
};