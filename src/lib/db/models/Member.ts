import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

export interface MemberAttributes {
  id: string;
  familyId: string;
  firstName: string;
  lastName?: string;
  nickname?: string;
  gender: 'male' | 'female';
  birthDate?: Date;
  birthPlace?: string;
  deathDate?: Date;
  deathPlace?: string;
  isAlive: boolean;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  occupation?: string;
  education?: string;
  bio?: string;
  photoUrl?: string;
  email?: string;
  phone?: string;
  address?: string;
  isAdopted: boolean;
  metadata?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MemberCreationAttributes
  extends Optional<
    MemberAttributes,
    | 'id'
    | 'lastName'
    | 'nickname'
    | 'birthDate'
    | 'birthPlace'
    | 'deathDate'
    | 'deathPlace'
    | 'maritalStatus'
    | 'occupation'
    | 'education'
    | 'bio'
    | 'photoUrl'
    | 'email'
    | 'phone'
    | 'address'
    | 'isAdopted'
    | 'metadata'
    | 'createdAt'
    | 'updatedAt'
  > {}

class Member extends Model<MemberAttributes, MemberCreationAttributes> implements MemberAttributes {
  public id!: string;
  public familyId!: string;
  public firstName!: string;
  public lastName?: string;
  public nickname?: string;
  public gender!: 'male' | 'female';
  public birthDate?: Date;
  public birthPlace?: string;
  public deathDate?: Date;
  public deathPlace?: string;
  public isAlive!: boolean;
  public maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  public occupation?: string;
  public education?: string;
  public bio?: string;
  public photoUrl?: string;
  public email?: string;
  public phone?: string;
  public address?: string;
  public isAdopted!: boolean;
  public metadata?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Virtual field for full name
  public get fullName(): string {
    return this.lastName ? `${this.firstName} ${this.lastName}` : this.firstName;
  }

  // Calculate age
  public get age(): number | null {
    if (!this.birthDate) return null;
    const today = new Date();
    const endDate = this.deathDate || today;
    let age = endDate.getFullYear() - this.birthDate.getFullYear();
    const monthDiff = endDate.getMonth() - this.birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && endDate.getDate() < this.birthDate.getDate())) {
      age--;
    }
    return age;
  }
}

Member.init(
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
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    nickname: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female'),
      allowNull: false,
    },
    birthDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    birthPlace: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deathDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    deathPlace: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isAlive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    maritalStatus: {
      type: DataTypes.ENUM('single', 'married', 'divorced', 'widowed'),
      allowNull: true,
    },
    occupation: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    education: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    photoUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isAdopted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Members',
    timestamps: true,
    indexes: [
      {
        fields: ['familyId'],
      },
      {
        fields: ['firstName', 'lastName'],
      },
      {
        fields: ['birthDate'],
      },
    ],
  }
);

export default Member;
