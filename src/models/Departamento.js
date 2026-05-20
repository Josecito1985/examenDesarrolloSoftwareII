import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Departamento = sequelize.define('Departamento', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
}, {
    tableName: 'Departamento'
});

export default Departamento;