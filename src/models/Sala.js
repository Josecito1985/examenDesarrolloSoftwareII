import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Sala = sequelize.define('Sala', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true  
  },
  nombre: { 
    type: DataTypes.STRING(100),
    allowNull: false  
  },
  
}); {
    freezeTableName: true,
    timestamps: false   
}

