import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface ActivityLogAttributes {
  id: string;
  userId: string;
  familyId: string;
  action: string;
  entityType: 'member' | 'relationship' | 'photo' | 'document' | 'family' | 'user';
  entityId?: string;
  description: string;
  metadata?: object;
  ipAddress?: string;
  userAgent?: string;
  createdAt?: Date;
}

export interface ActivityLogCreationAttributes
  extends Optional<
    ActivityLogAttributes,
    'id' | 'entityId' | 'metadata' | 'ipAddress' | 'userAgent' | 'createdAt'
  > {}

class ActivityLog
  extends Model<ActivityLogAttributes, ActivityLogCreationAttributes>
  implements ActivityLogAttributes
{
  public id!: string;
  public userId!: string;
  public familyId!: string;
  public action!: string;
  public entityType!: 'member' | 'relationship' | 'photo' | 'document' | 'family' | 'user';
  public entityId?: string;
  public description!: string;
  public metadata?: object;
  public ipAddress?: string;
  public userAgent?: string;

  public readonly createdAt!: Date;
}

ActivityLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    familyId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Families',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    entityType: {
      type: DataTypes.ENUM('member', 'relationship', 'photo', 'document', 'family', 'user'),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'ActivityLogs',
    timestamps: true,
    updatedAt: false,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['familyId'],
      },
      {
        fields: ['createdAt'],
      },
      {
        fields: ['entityType', 'entityId'],
      },
    ],
  }
);

export default ActivityLog;
