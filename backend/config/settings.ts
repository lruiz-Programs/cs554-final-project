


export const mongoConfig = {
  serverUrl: 'mongodb://localhost:'+ process.env.MONGODB_PORT != undefined ? '27117' : process.env.MONGODB_PORT + '/',
  database: 'cs554-final-project'
};
