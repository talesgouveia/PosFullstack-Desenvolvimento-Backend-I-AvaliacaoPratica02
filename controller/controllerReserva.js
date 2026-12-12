const Equipamento =
  require('../model/modelosNaoRelacional.js');

const {
  Participante,
  Espaco,
  Reserva
} = require('../model/modelosRelacional.js');

exports.criar_get = async function (req, res) {
  const id = req.params.id;

  const equipamento = await Equipamento.findById(
    id,
    'nome categoria quantidade_disponivel'
  );

  const espacos = await Espaco.findAll({
    order: [['nome', 'ASC']]
  });

  const contexto = {
    titulo_pagina: 'Realização de Reserva',
    equipamento: equipamento,
    disponivel: equipamento.quantidade_disponivel > 0,
    espacos: espacos
  };

  res.render('criaReserva', contexto);
};

exports.criar_post = async function (req, res) {
  const id = req.params.id;

  const equipamento = await Equipamento.findById(
    id,
    'nome categoria quantidade_disponivel'
  );

  // Simula usuário autenticado buscando pelo email cadastrado no povoamento
  const participante = await Participante.findOne({
    where: {
      email: 'ana.martins@email.com'
    }
  });

  const espaco = await Espaco.findByPk(req.body.espaco_id);

  // Converte a data recebida (YYYY-MM-DD) mantendo o dia local
  const data_uso =
    new Date(req.body.data_uso + 'T12:00:00');

  const nova_reserva = await Reserva.create({
    data_uso: data_uso,
    periodo: req.body.periodo,
    quantidade: Number(req.body.quantidade),
    status: 'PENDENTE',
    equipamento_mongodb_id: equipamento._id.toString(),
    participante_id: participante.id,
    espaco_id: espaco.id
  });

  const contexto = {
    titulo_pagina: 'Reserva Realizada',
    participante_nome: participante.nome,
    equipamento_nome: equipamento.nome,
    espaco_nome: espaco.nome,
    data_uso:
      nova_reserva.data_uso.toLocaleDateString('pt-BR'),
    periodo: nova_reserva.periodo,
    quantidade: nova_reserva.quantidade,
    status: nova_reserva.status
  };

  res.render('confirmacaoReserva', contexto);
};

exports.gerenciar = async function (req, res) {
  const reservasDb = await Reserva.findAll({
    include: [Participante, Espaco],
    order: [['criada_em', 'DESC']]
  });

  const reservas = [];

  for (const reserva of reservasDb) {
    const equipamento = await Equipamento.findById(
      reserva.equipamento_mongodb_id,
      'nome'
    );

    reservas.push({
      id: reserva.id,
      criada_em: reserva.criada_em.toLocaleDateString('pt-BR'),
      participante_nome: reserva.Participante.nome,
      espaco_nome: reserva.Espaco.nome,
      equipamento_nome: equipamento
        ? equipamento.nome
        : 'Não encontrado',
      data_uso:
        reserva.data_uso.toLocaleDateString('pt-BR'),
      periodo: reserva.periodo,
      quantidade: reserva.quantidade,
      status: reserva.status,
      atualizada_em:
        reserva.atualizada_em.toLocaleDateString('pt-BR')
    });
  }

  const espacosDb = await Espaco.findAll({
    order: [['nome', 'ASC']]
  });

  const reservas_por_espaco = [];

  for (const espaco of espacosDb) {
    const quantidade = await espaco.countReservas();

    reservas_por_espaco.push({
      nome: espaco.nome,
      quantidade: quantidade
    });
  }

  const contexto = {
    titulo_pagina: 'Gerenciamento de Reservas',
    reservas: reservas,
    reservas_por_espaco: reservas_por_espaco
  };

  res.render('gerenciaReservas', contexto);
};

exports.alterar_status = async function (req, res) {
  const id = req.params.id;
  const status = req.params.status;

  await Reserva.update(
    { status: status },
    {
      where: { id: id }
    }
  );

  res.redirect('/reserva');
};