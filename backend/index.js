const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Agent Coordinator is running!');
});

app.listen(port, () => {
  console.log(`Agent Coordinator listening at http://localhost:${port}`);
});
