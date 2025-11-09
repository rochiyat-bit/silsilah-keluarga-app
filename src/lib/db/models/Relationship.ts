import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface RelationshipAttributes {
  id: string;
  memberId: string;
  relatedMemberId: string;
  relationType: 'parent' | 'spouse' | 'child';
  marriageDate?: Date;
  divorceDate?: Date;
  isActive: boolean;
  metadata?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface RelationshipCreationAttributes
  extends Optional<
    RelationshipAttributes,
    'id' | 'marriageDate' | 'divorceDate' | 'isActive' | 'metadata' | 'createdAt' | 'updatedAt'
  > {}

class Relationship
  extends Model<RelationshipAttributes, RelationshipCreationAttributes>
  implements RelationshipAttributes
{
  public id!: string;
  public memberId!: string;
  public relatedMemberId!: string;
  public relationType!: 'parent' | 'spouse' | 'child';
  public marriageDate?: Date;
  public divorceDate?: Date;
  public isActive!: boolean;
  public metadata?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Relationship.init(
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
    relatedMemberId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Members',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    relationType: {
      type: DataTypes.ENUM('parent', 'spouse', 'child'),
      allowNull: false,
    },
    marriageDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    divorceDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Relationships',
    timestamps: true,
    indexes: [
      {
        fields: ['memberId'],
      },
      {
        fields: ['relatedMemberId'],
      },
      {
        fields: ['relationType'],
      },
      {
        unique: true,
        fields: ['memberId', 'relatedMemberId', 'relationType'],
      },
    ],
  }
);

export default Relationship;
