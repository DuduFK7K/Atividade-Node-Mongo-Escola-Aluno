const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');

// GET /alunos
router.get('/', alunoController.getAlunos);

// GET /alunos/:ra
router.get('/:ra', alunoController.getAlunoByRa);

// GET /alunos/:ra/disciplinas
router.get('/:ra/disciplinas', alunoController.getDisciplinas);

// PUT /alunos/:ra
router.put('/:ra', alunoController.updateAluno);

module.exports = router;