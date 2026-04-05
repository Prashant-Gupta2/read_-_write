const http = require("http");
const fs = require("fs");

const formHTML = `
  <form action="/message" method="POST">
    <label>Write something:</label>
    <input type="text" name="usermessage"/>
    <button type="submit">Submit</button>
  </form>
`;

let server = http.createServer((req, res) => {

  if (req.url === "/") {
    res.statusCode = 302;
    res.setHeader("Location", "/message");
    res.end();
  }
  else if (req.url === "/message" && req.method === "GET") {

    fs.readFile("read.txt", "utf-8", (err, data) => {

      res.setHeader("Content-Type", "text/html");
      res.end(`
        ${formHTML}
        <h4>${data}</h4>
      `);
    });
  }

  else if (req.url === "/message" && req.method === "POST") {

    let body = [];

    req.on("data",(chunk)=>{
      body.push(chunk)
    })

    req.on("end", () => {
      const parsedData = Buffer.concat(body).toString().split("=")[1];

      fs.writeFile("read.txt", parsedData, (err) => {
        if (err) throw err;

        res.statusCode = 302;
        res.setHeader("Location", "/message");
        res.end();
      });
    });
  }

  else {
    res.statusCode = 404;
    res.end("Page Not Found!");
  }

});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});