import 'dotenv/config';
export const ROLE = {
  admin: 'ADMIN',
  user: 'USER',
};

export const Configuration = {
  JWT_SECRET: process.env.JWT_SECRET,
  // url
  BASE_URL: process.env.URL,
  // Database
  DATABASE_TYPE: process.env.DATABASE_TYPE,
  DATABASE_HOST: process.env.DATABASE_HOST,
  DATABASE_PORT: parseInt(process.env.DATABASE_PORT),
  DATABASE_NAME: process.env.DATABASE_NAME,
  DATABASE_USERNAME: process.env.DATABASE_USERNAME,
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD,

  SALT: 10,
};
