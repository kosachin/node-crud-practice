import * as http from 'http';

const server = http.createServer((req, res) => {});

server.on('error', () => {});
server.listen(3000, () => {
  console.log(`server is running on 3000`);
});
