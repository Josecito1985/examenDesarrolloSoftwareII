import { Router } from 'express';
import { MedicoRoutes } from './Medico.js';
import { PacienteRoutes } from './Paciente.js';
import { DepartamentoRoutes } from './Departamento.js';
import { CitaMedicaRoutes } from './CitaMedica.js'; 


const router = Router();

router.use('/departamentos', DepartamentoRoutes);
router.use('/medicos', MedicoRoutes);
router.use('/pacientes', PacienteRoutes);
router.use('/citas', CitaMedicaRoutes);


export default router;