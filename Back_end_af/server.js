import 'dotenv/config'; // carrega variáveis do .env automaticamente
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

app.use(express.json()); // habilita JSON no body
app.use(cors());         // libera acesso de outras origens
app.use(morgan('dev'));  // mostra logs como GET /route 200 15ms

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('🎉 Conectado ao MongoDB!'))
  .catch(err => console.error('Erro ao conectar:', err));

  const Transaction = mongoose.model('Transaction', {
  title: String,
  amount: Number,
  type: String,     // "income" ou "expense"
  category: String,
  date: Date
});

app.post('/transactions', async (req, res) => {
  try {
    const data = req.body;
    const transaction = await Transaction.create(data);
    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/transactions', async (req, res) => {
  const data = await Transaction.find();
  res.json(data);
});

app.get('/transactions/:id', async (req, res) => {
  try {
    const item = await Transaction.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Não encontrado" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.put('/transactions/:id', async (req, res) => {
  try {
    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/transactions/:id', async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: 'Transação removida com sucesso' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.listen(process.env.PORT, () => {
  console.log(` Servidor rodando na porta ${process.env.PORT}`);
});
