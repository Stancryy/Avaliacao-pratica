//Atividade: Criar Codigo de criação do banco de dados das Vagas e importar vagas do .csv 
//(OBS.: crie o banco por aqui primeiro e importe os dados no banco criado pelo seu código)

export default (sequelize, DataTypes) => {
  const Vaga = sequelize.define('Vaga', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    salario: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    dataLimite: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'vagas',
    timestamps: true
  });

  return Vaga;
};