import { createServer } from 'node:http';
const message = JSON.stringify({
    message:"This is message"
})

const dont = JSON.stringify({
    dont:"Do not read"
})
// const style = `  <style>
// :root {
//     color-scheme:dark only;
// }
// body {
//   font-family: system-ui, sans-serif;
//   margin: 2rem;
// }
// button {
//   font-weight: bold;
//   color: #ff4500;
//   background-color: #f0f0f0;
//   padding: 2px 6px;
//   border-radius: 4px;
//   box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
//   text-transform: uppercase;
//   letter-spacing: 0.5px;
//   font-size: 1.5rem;
// }
// </style>`
// const title = "<title>Egamberdi</title>"
// const html = `<!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8" />
//   <meta http-equiv="X-UA-Compatible" content="IE=edge" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   ${title}
//   ${style}
// </head>
// <body>
//   <button onclick="alert('why you did this')">Do not click!</button>
// </body>
// </html>`;

const server = createServer((req, res) => {
    if (req.url === '/dont') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
          });
          res.end(dont);
      } else if (req.url === '/message') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
          });
          res.end(message);
      }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Listening on http://127.0.0.1:3000');
});
