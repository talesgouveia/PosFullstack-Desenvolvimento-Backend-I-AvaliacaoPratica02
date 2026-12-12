const { DataTypes } = require('sequelize');
const sequelize = require('./serverRelacional.js');

const Participante = sequelize.define(
  'Participante',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    telefone: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    freezeTableName: true,
    tableName: 'participante',
    timestamps: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
  }
);

const Espaco = sequelize.define(
  'Espaco',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    localizacao: {
      type: DataTypes.STRING,
      allowNull: false
    },
    capacidade_pessoas: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    freezeTableName: true,
    tableName: 'espaco',
    timestamps: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
  }
);

const Reserva = sequelize.define(
  'Reserva',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    data_uso: {
      type: DataTypes.DATE,
      allowNull: false
    },
    periodo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    quantidade: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'PENDENTE'
    },
    equipamento_mongodb_id: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    freezeTableName: true,
    tableName: 'reserva',
    timestamps: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
  }
);

// Relacionamentos 1:N definidos em ambos os modelos
Participante.hasMany(Reserva, {
  foreignKey: {
    name: 'participante_id',
    allowNull: false
  }
});

Reserva.belongsTo(Participante, {
  foreignKey: {
    name: 'participante_id',
    allowNull: false
  }
});

Espaco.hasMany(Reserva, {
  foreignKey: {
    name: 'espaco_id',
    allowNull: false
  }
});

Reserva.belongsTo(Espaco, {
  foreignKey: {
    name: 'espaco_id',
    allowNull: false
  }
});

sequelize.sync();

module.exports = {
  Participante,
  Espaco,
  Reserva
};