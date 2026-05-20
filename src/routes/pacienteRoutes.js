import { Router } from 'express';
import { Paciente, HistorialMedico } from '../models/index.js';

const router = Router();

router.get('/', async (req, res) => {
    try { res.json(await Paciente.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', async (req, res) => {
    try { res.json(await Paciente.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
    try { res.status(201).json(await Paciente.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
    try { 
        await Paciente.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
    try { 
        await Paciente.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;