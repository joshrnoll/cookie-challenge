const express = require('express');
const app = express();
const port = 3001;

app.get('/:name', (req, res) => {

  let opts = {
    maxAge: 900000,
    httpOnly: true,
    sameSite: 'strict',
  }

  res.cookie('name', req.params.name, opts)

  res.send(`Hello, ${req.params.name}!`)
})

app.listen(port, () => console.log(`Server listening on port http://localhost:${port}`))