import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface DocumentAttributes {
  id: string;
  memberId: string;
  type: 'birth_certificate' | 'marriage_certificate' | 'death_certificate' | 'other';
  url: string;
  description?: string;
  uploadedBy: string;
  metadata?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DocumentCreationAttributes
  extends Optional<DocumentAttributes, 'id' | 'description' | 'metadata' | 'createdAt' | 'updatedAt'> {}

class Document extends Model<DocumentAttributes, DocumentCreationAttributes> implements DocumentAttributes {
  public id!: string;
  public memberId!: string;
  public type!: 'birth_certificate' | 'marriage_certificate' | 'death_certificate' | 'other';
  public url!: string;
  public description?: string;
  public uploadedBy!: string;
  public metadata?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Document.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    memberId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Members',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    type: {
      type: DataTypes.ENUM('birth_certificate', 'marriage_certificate', 'death_certificate', 'other'),
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    uploadedBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Documents',
    timestamps: true,
    indexes: [
      {
        fields: ['memberId'],
      },
      {
        fields: ['type'],
      },
    ],
  }
);

export default Document;
