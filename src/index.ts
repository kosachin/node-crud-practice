import * as http from 'http';

const PORT = process.env.PORT || 3000;

const server = http.createServer(
  (req: http.IncomingMessage, res: http.ServerResponse) => {}
);

server.on('error', (err) => {
  console.log(`server error: ${err}`);
});
server.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
