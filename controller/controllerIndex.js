const Equipamento = require('../model/modelosNaoRelacional.js');

const {
  Participante,
  Espaco,
  Reserva
} = require('../model/modelosRelacional.js');

exports.tela_principal = async function (req, res) {
  const equipamentos = await Equipamento.find(
    {},
    'nome categoria quantidade_disponivel',
    {
      sort: { nome: 1 },
      limit: 6
    }
  );

  const contexto = {
    titulo_pagina: 'Centro de Atividades',
    equipamentos: equipamentos
  };

  res.render('index', contexto);
};

exports.post_tela_principal = async function (req, res) {
  const termo = req.body.termo;

  if (!termo || termo.trim() === '') {
    return res.redirect('/');
  }

  const equipamentos = await Equipamento.find(
    {
      $text: { $search: termo }
    },
    'nome categoria quantidade_disponivel',
    {
      sort: { nome: 1 },
      limit: 6
    }
  );

  const contexto = {
    titulo_pagina: 'Centro de Atividades - Pesquisa',
    equipamentos: equipamentos,
    termo: termo,
    pesquisa: true
  };

  res.render('index', contexto);
};

exports.povoamento = async function (req, res) {
  // 3 Participantes
  const p1 = await Participante.create({
    nome: 'Ana Martins',
    email: 'ana.martins@email.com',
    telefone: '(32) 99999-1111'
  });

  const p2 = await Participante.create({
    nome: 'Bruno Silva',
    email: 'bruno.silva@email.com',
    telefone: '(32) 99999-2222'
  });

  const p3 = await Participante.create({
    nome: 'Carla Souza',
    email: 'carla.souza@email.com',
    telefone: '(32) 99999-3333'
  });

  // 3 Espaços
  const e1 = await Espaco.create({
    nome: 'Auditório',
    localizacao: 'Térreo',
    capacidade_pessoas: 120
  });

  const e2 = await Espaco.create({
    nome: 'Laboratório',
    localizacao: 'Bloco B - Sala 201',
    capacidade_pessoas: 30
  });

  const e3 = await Espaco.create({
    nome: 'Sala de Reuniões',
    localizacao: '1º Andar',
    capacidade_pessoas: 15
  });

  // 10 Equipamentos distintos
  const equipamentosCriados = await Equipamento.insertMany([
    {
      nome: 'Caixa de Som Portátil',
      categoria: 'AUDIO',
      quantidade_disponivel: 0,
      detalhes: {
        potencia: '100W',
        conectividade: 'Bluetooth / P2'
      }
    },
    {
      nome: 'Computador Desktop',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 3,
      detalhes: {
        processador: 'Intel i5',
        memoria: '16GB RAM',
        armazenamento: '512GB SSD'
      }
    },
    {
      nome: 'Câmera de Vídeo',
      categoria: 'VIDEO',
      quantidade_disponivel: 4,
      detalhes: {
        resolucao: '4K',
        sensor: 'CMOS'
      }
    },
    {
      nome: 'Mesa de Som',
      categoria: 'AUDIO',
      quantidade_disponivel: 3,
      detalhes: {
        canais: '12 canais',
        alimentacao: 'Bivolt'
      }
    },
    {
      nome: 'Microfone sem Fio',
      categoria: 'AUDIO',
      quantidade_disponivel: 2,
      detalhes: {
        frequencia: 'UHF',
        alcance: '50 metros'
      }
    },
    {
      nome: 'Monitor',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 6,
      detalhes: {
        tela: '24 polegadas',
        conexao: 'HDMI'
      }
    },
    {
      nome: 'Notebook',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 1,
      detalhes: {
        processador: 'Ryzen 5',
        memoria: '8GB RAM'
      }
    },
    {
      nome: 'Projetor Multimídia',
      categoria: 'VIDEO',
      quantidade_disponivel: 2,
      detalhes: {
        lumens: '3600 ANSI Lumens',
        resolucao: 'Full HD',
        entradas: 'HDMI / VGA'
      }
    },
    {
      nome: 'Roteador Wi-Fi',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 0,
      detalhes: {
        velocidade: '1200 Mbps',
        bandas: 'Dual Band'
      }
    },
    {
      nome: 'Tripé Profissional',
      categoria: 'VIDEO',
      quantidade_disponivel: 5,
      detalhes: {
        altura_maxima: '1,80m',
        material: 'Alumínio'
      }
    }
  ]);

  const microfone = equipamentosCriados.find(
    (equipamento) => equipamento.nome === 'Microfone sem Fio'
  );

  const mesaSom = equipamentosCriados.find(
    (equipamento) => equipamento.nome === 'Mesa de Som'
  );

  const projetor = equipamentosCriados.find(
    (equipamento) => equipamento.nome === 'Projetor Multimídia'
  );

  // 3 Reservas de exemplo
  await Reserva.create({
    data_uso: new Date('2026-12-10T12:00:00'),
    periodo: 'MANHA',
    quantidade: 1,
    status: 'PENDENTE',
    equipamento_mongodb_id: microfone._id.toString(),
    participante_id: p1.id,
    espaco_id: e1.id
  });

  await Reserva.create({
    data_uso: new Date('2026-12-11T12:00:00'),
    periodo: 'TARDE',
    quantidade: 1,
    status: 'CONFIRMADA',
    equipamento_mongodb_id: mesaSom._id.toString(),
    participante_id: p2.id,
    espaco_id: e3.id
  });

  await Reserva.create({
    data_uso: new Date('2026-12-12T12:00:00'),
    periodo: 'NOITE',
    quantidade: 1,
    status: 'CANCELADA',
    equipamento_mongodb_id: projetor._id.toString(),
    participante_id: p3.id,
    espaco_id: e2.id
  });

  res.redirect('/');
};