import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface InvitationAttributes {
  id: string;
  familyId: string;
  email: string;
  token: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  invitedBy: string;
  expiresAt: Date;
  acceptedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface InvitationCreationAttributes
  extends Optional<InvitationAttributes, 'id' | 'status' | 'acceptedAt' | 'createdAt' | 'updatedAt'> {}

class Invitation extends Model<InvitationAttributes, InvitationCreationAttributes> implements InvitationAttributes {
  public id!: string;
  public familyId!: string;
  public email!: string;
  public token!: string;
  public role!: 'admin' | 'editor' | 'viewer';
  public status!: 'pending' | 'accepted' | 'rejected' | 'expired';
  public invitedBy!: string;
  public expiresAt!: Date;
  public acceptedAt?: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Check if invitation is expired
  public get isExpired(): boolean {
    return new Date() > this.expiresAt;
  }
}

Invitation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    role: {
      type: DataTypes.ENUM('admin', 'editor', 'viewer'),
      allowNull: false,
      defaultValue: 'viewer',
    },
    status: {
      type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'expired'),
      allowNull: false,
      defaultValue: 'pending',
    },
    invitedBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    acceptedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Invitations',
    timestamps: true,
    indexes: [
      {
        fields: ['familyId'],
      },
      {
        fields: ['email'],
      },
      {
        fields: ['token'],
      },
      {
        fields: ['status'],
      },
    ],
  }
);

export default Invitation;
