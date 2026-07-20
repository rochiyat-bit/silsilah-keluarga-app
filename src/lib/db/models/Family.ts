import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface FamilyAttributes {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  settings?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FamilyCreationAttributes
  extends Optional<FamilyAttributes, 'id' | 'description' | 'settings' | 'createdAt' | 'updatedAt'> {}

class Family extends Model<FamilyAttributes, FamilyCreationAttributes> implements FamilyAttributes {
  public id!: string;
  public name!: string;
  public description?: string;
  public createdBy!: string;
  public settings?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Family.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    settings: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {
        allowPublicView: false,
        defaultTreeLayout: 'horizontal',
        theme: 'light',
      },
    },
  },
  {
    sequelize,
    tableName: 'Families',
    timestamps: true,
  }
);

export default Family;
