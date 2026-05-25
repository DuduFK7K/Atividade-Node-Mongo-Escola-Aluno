const mongoose = require('mongoose');

const DisciplinaSchema = new mongoose.Schema({
    codigo: { type: String, required: true },
    nome: { type: String, required: true },
    professor: { type: String, required: true }
});

const AlunoSchema = new mongoose.Schema({
    ra: { type: String, required: true, unique: true },
    nome: { type: String, required: true },
    disciplinas: [DisciplinaSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model('Aluno', AlunoSchema);