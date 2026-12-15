require('dotenv').config()

module.exports = {
  development: {
    username: 'root',
    password: 'password',
    database: 'forum',
    host: '127.0.0.1',
    dialect: 'mysql'
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  },
  travis: {
    username: 'travis',
    database: 'forum',
    host: '127.0.0.1',
    dialect: 'mysql',
    logging: false
  }
}
