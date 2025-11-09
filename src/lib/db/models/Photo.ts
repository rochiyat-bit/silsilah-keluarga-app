import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface PhotoAttributes {
  id: string;
  memberId: string;
  url: string;
  caption?: string;
  isPrimary: boolean;
  uploadedBy: string;
  metadata?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PhotoCreationAttributes
  extends Optional<PhotoAttributes, 'id' | 'caption' | 'isPrimary' | 'metadata' | 'createdAt' | 'updatedAt'> {}

class Photo extends Model<PhotoAttributes, PhotoCreationAttributes> implements PhotoAttributes {
  public id!: string;
  public memberId!: string;
  public url!: string;
  public caption?: string;
  public isPrimary!: boolean;
  public uploadedBy!: string;
  public metadata?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Photo.init(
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
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    caption: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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
    tableName: 'Photos',
    timestamps: true,
    indexes: [
      {
        fields: ['memberId'],
      },
    ],
  }
);

export default Photo;
