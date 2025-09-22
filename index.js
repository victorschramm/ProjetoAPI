const express = require('express');
const db = require('./database');
const app = express();
app.use(express.json()); 

// ✅ CREATE – POST /produtos
app.post('/produtos', (req, res) => { //ROTA
    const { nome, preco, estoque } = req.body;
    db.run('INSERT INTO produtos (nome, preco, estoque) VALUES (?, ?,?)', [nome, preco, estoque], 
        function (err) {
            if(err) return res.status(500),json({erro: err.message});
            res.status(201).json({id: this.lastID, nome, preco, estoque});
        });
});

// ✅ READ – GET /produtos
app.get('/produtos', (req, res) =>{
    db.all('SELECT * FROM produtos', (err, rows) =>{
        if (err) return res.status(500).json({erro: err.message});
        res.json(rows);
    });
});

// ✅ READ – GET /produtos/:id
app.get('/produtos/:id', (req, res) =>{
    const { id } = req.params;
    db.all('SELECT * FROM produtos WHERE id = ?',[id],(err, rows) =>{
        if (err) return res.status(500).json({erro: err.message});
        res.json(rows);
    });
});

// ✅ UPDATE – PUT /todos/:id
app.put('/produtos/:id', (req, res) => {
  const { id } = req.params;
  const { nome, preco, estoque } = req.body;
  db.run('UPDATE produtos SET nome = ?, preco = ?, estoque = ? WHERE id = ?', [nome, preco, estoque, id],
    function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) return res.status(404).json({ msg: 'Não encontrado' });
        res.json({ id, nome, preco, estoque });
    });
});

// ✅ DELETE – DELETE /todos/:id
app.delete('/produtos/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM produtos WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ msg: 'Não encontrado' });
    res.json({ msg: 'Produto removido' });
  });
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));