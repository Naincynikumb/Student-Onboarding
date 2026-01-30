import { Client } from 'pg';

export const pgClient = new Client({
  user: 'postgres',          
  host: 'localhost',         
  database: 'CREATE DATABASE studentdb;',     
  password: 'Naincy112233',  
  port: 5432,                
});

pgClient.connect()
  .then(() => console.log('PostgreSQL Connected Successfully'))
  .catch(err => console.error('PostgreSQL Connection Error:', err));


  
