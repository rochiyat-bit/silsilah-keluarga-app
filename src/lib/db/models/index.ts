import User from './User';
import Family from './Family';
import Member from './Member';
import Relationship from './Relationship';
import Photo from './Photo';
import Document from './Document';
import ActivityLog from './ActivityLog';
import Invitation from './Invitation';

// Define associations
export const setupAssociations = () => {
  // User - Family associations
  User.belongsTo(Family, { foreignKey: 'familyId', as: 'family' });
  Family.hasMany(User, { foreignKey: 'familyId', as: 'members' });
  Family.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

  // Family - Member associations
  Family.hasMany(Member, { foreignKey: 'familyId', as: 'familyMembers', onDelete: 'CASCADE' });
  Member.belongsTo(Family, { foreignKey: 'familyId', as: 'family' });

  // Member - Relationship associations
  Member.hasMany(Relationship, { foreignKey: 'memberId', as: 'relationships', onDelete: 'CASCADE' });
  Member.hasMany(Relationship, {
    foreignKey: 'relatedMemberId',
    as: 'relatedRelationships',
    onDelete: 'CASCADE',
  });

  Relationship.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });
  Relationship.belongsTo(Member, { foreignKey: 'relatedMemberId', as: 'relatedMember' });

  // Member - Photo associations
  Member.hasMany(Photo, { foreignKey: 'memberId', as: 'photos', onDelete: 'CASCADE' });
  Photo.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });
  Photo.belongsTo(User, { foreignKey: 'uploadedBy', as: 'uploader' });

  // Member - Document associations
  Member.hasMany(Document, { foreignKey: 'memberId', as: 'documents', onDelete: 'CASCADE' });
  Document.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });
  Document.belongsTo(User, { foreignKey: 'uploadedBy', as: 'uploader' });

  // ActivityLog associations
  ActivityLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  ActivityLog.belongsTo(Family, { foreignKey: 'familyId', as: 'family' });

  // Invitation associations
  Invitation.belongsTo(Family, { foreignKey: 'familyId', as: 'family' });
  Invitation.belongsTo(User, { foreignKey: 'invitedBy', as: 'inviter' });
  Family.hasMany(Invitation, { foreignKey: 'familyId', as: 'invitations', onDelete: 'CASCADE' });
};

// Initialize associations
setupAssociations();

export { User, Family, Member, Relationship, Photo, Document, ActivityLog, Invitation };

export default {
  User,
  Family,
  Member,
  Relationship,
  Photo,
  Document,
  ActivityLog,
  Invitation,
};
