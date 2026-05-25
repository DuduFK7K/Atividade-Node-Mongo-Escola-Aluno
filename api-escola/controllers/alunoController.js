const Aluno = require('../models/Aluno');


// 🔹 GET /alunos
exports.getAlunos = async (req, res) => {
    try {
        const alunos = await Aluno.find();
        res.status(200).json(alunos);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


// 🔹 GET /alunos/:ra
exports.getAlunoByRa = async (req, res) => {
    try {
        const aluno = await Aluno.findOne({ ra: req.params.ra });

        if (!aluno) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado' });
        }

        res.status(200).json(aluno);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


// 🔹 GET /alunos/:ra/disciplinas
exports.getDisciplinas = async (req, res) => {
    try {
        const aluno = await Aluno.findOne({ ra: req.params.ra });

        if (!aluno) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado' });
        }

        res.status(200).json(aluno.disciplinas);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


// 🔹 PUT /alunos/:ra
exports.updateAluno = async (req, res) => {
    try {
        const aluno = await Aluno.findOneAndUpdate(
            { ra: req.params.ra },
            req.body,
            { returnDocument: 'after', runValidators: true }
        );

        if (!aluno) {
            return res.status(404).json({ mensagem: 'Aluno não encontrado' });
        }

        res.status(200).json(aluno);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};