//Atividade: incluir Vagas, importar dados do CSV, ao final devem haver 3 tabelas, 2 com dados importados e uma com usuario criado
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import createUserModel from './User.js';
import createPostModel from './Post.js';
import createVagaModel from './Vaga.js';

dotenv.config();

let sequelize;

if (process.env.DATABASE_URL) {
  console.log('Conectando ao PostgreSQL via DATABASE_URL...');
  const isInternalUrl = process.env.DATABASE_URL.includes('dpg-') && !process.env.DATABASE_URL.includes('.render.com');

  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: isInternalUrl ? {} : {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  });
} else {
  console.log(`Conectando ao PostgreSQL em ${process.env.DB_HOST || 'localhost'}...`);
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
      host: process.env.DB_HOST || 'localhost',
      dialect: 'postgres'
    }
  );
}

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = createUserModel(sequelize, Sequelize);
db.Post = createPostModel(sequelize, Sequelize); 
db.Vaga = createVagaModel(sequelize, Sequelize);

db.Post.belongsTo(db.User, { foreignKey: 'userID', as: 'autor' });
db.User.hasMany(db.Post, { foreignKey: 'userID', as: 'posts' });

export default db;
