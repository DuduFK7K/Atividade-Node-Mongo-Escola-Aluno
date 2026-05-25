require('dotenv').config();
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
    // fallback
}
const mongoose = require('mongoose');
const Aluno = require('./models/Aluno');

const alunosIniciais = [
    {
        "ra": "1",
        "nome": "João",
        "disciplinas": [
            { "codigo": "MAT101", "nome": "Matemática", "professor": "Prof. Carlos" },
            { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
            { "codigo": "POR101", "nome": "Português", "professor": "Prof. João" },
            { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" }
        ]
    },
    {
        "ra": "2",
        "nome": "Maria",
        "disciplinas": [
            { "codigo": "MAT101", "nome": "Matemática", "professor": "Prof. Carlos" },
            { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
            { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" }
        ]
    },
    {
        "ra": "3",
        "nome": "Pedro",
        "disciplinas": [
            { "codigo": "CIE101", "nome": "Ciências", "professor": "Prof. João" },
            { "codigo": "HIS101", "nome": "História", "professor": "Prof. Ana" },
            { "codigo": "POR101", "nome": "Português", "professor": "Prof. João" },
            { "codigo": "GEO101", "nome": "Geografia", "professor": "Prof. Ana" },
            { "codigo": "EDF101", "nome": "Educação Física", "professor": "Prof. Carlos" }
        ]
    }
];

async function seedDatabase() {
    try {
        const dbUri = process.env.MONGODB_URI;
        if (!dbUri) {
            throw new Error("MONGODB_URI não foi definida no arquivo .env");
        }

        console.log('🔄 Conectando ao MongoDB Atlas...');
        await mongoose.connect(dbUri);
        console.log('✅ Conexão estabelecida com sucesso.');

        console.log('🧹 Limpando coleção de Alunos existente...');
        await Aluno.deleteMany({});

        console.log('🌱 Semeando dados de Alunos...');
        await Aluno.insertMany(alunosIniciais);
        console.log('✅ Banco de dados semeado com sucesso!');

    } catch (error) {
        console.error('❌ Erro durante a semeadura do banco:', error);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Conexão encerrada.');
    }
}

seedDatabase();
