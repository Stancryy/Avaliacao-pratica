//Atividade: Completar Usuario (lembre-se de atualizar o banco ou reinicia-lo)

export default (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    nome: DataTypes.STRING,
    idade: DataTypes.INTEGER,
    email: { 
      type: DataTypes.STRING,
      unique: true
    },
    senha: DataTypes.STRING,
  });



  return User;
};
