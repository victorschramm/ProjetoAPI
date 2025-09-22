const sqlite3 = require('sqlite3').verbose();

//cria ou abre arquivo do banco
const db = new sqlite3.Database('todos.db');

//cria a tabela SE NÃO EXISTIR
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            preco REAL NOT NULL,
            estoque INTEGER,
            criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
});

module.exports = db;