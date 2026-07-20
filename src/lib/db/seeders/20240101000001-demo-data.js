'use strict';

const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Generate UUIDs
    const userId = uuidv4();
    const familyId = uuidv4();
    const member1Id = uuidv4();
    const member2Id = uuidv4();
    const member3Id = uuidv4();
    const member4Id = uuidv4();

    // Create demo user
    await queryInterface.bulkInsert('Users', [
      {
        id: userId,
        email: 'demo@familytree.com',
        password: await bcrypt.hash('Demo1234!', 12),
        name: 'Demo User',
        role: 'admin',
        familyId: familyId,
        emailVerified: true,
        provider: 'credentials',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // Create demo family
    await queryInterface.bulkInsert('Families', [
      {
        id: familyId,
        name: 'Smith Family',
        description: 'Demo family tree for testing',
        createdBy: userId,
        settings: JSON.stringify({
          allowPublicView: false,
          defaultTreeLayout: 'horizontal',
          theme: 'light',
        }),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // Create demo members
    await queryInterface.bulkInsert('Members', [
      {
        id: member1Id,
        familyId: familyId,
        firstName: 'John',
        lastName: 'Smith',
        gender: 'male',
        birthDate: '1950-01-15',
        birthPlace: 'New York, USA',
        isAlive: true,
        maritalStatus: 'married',
        occupation: 'Retired Teacher',
        education: 'Master of Education',
        bio: 'Grandfather and family patriarch',
        isAdopted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: member2Id,
        familyId: familyId,
        firstName: 'Mary',
        lastName: 'Smith',
        gender: 'female',
        birthDate: '1952-03-20',
        birthPlace: 'Boston, USA',
        isAlive: true,
        maritalStatus: 'married',
        occupation: 'Retired Nurse',
        education: 'Bachelor of Nursing',
        bio: 'Grandmother and family matriarch',
        isAdopted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: member3Id,
        familyId: familyId,
        firstName: 'Robert',
        lastName: 'Smith',
        gender: 'male',
        birthDate: '1975-06-10',
        birthPlace: 'Chicago, USA',
        isAlive: true,
        maritalStatus: 'married',
        occupation: 'Software Engineer',
        education: 'Bachelor of Computer Science',
        bio: 'Son of John and Mary',
        isAdopted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: member4Id,
        familyId: familyId,
        firstName: 'Emily',
        lastName: 'Smith',
        gender: 'female',
        birthDate: '2000-09-25',
        birthPlace: 'San Francisco, USA',
        isAlive: true,
        maritalStatus: 'single',
        occupation: 'Student',
        education: 'University Student',
        bio: 'Granddaughter of John and Mary, daughter of Robert',
        isAdopted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // Create relationships
    await queryInterface.bulkInsert('Relationships', [
      // John and Mary are spouses
      {
        id: uuidv4(),
        memberId: member1Id,
        relatedMemberId: member2Id,
        relationType: 'spouse',
        marriageDate: '1973-05-15',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Robert is child of John
      {
        id: uuidv4(),
        memberId: member1Id,
        relatedMemberId: member3Id,
        relationType: 'child',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Robert is child of Mary
      {
        id: uuidv4(),
        memberId: member2Id,
        relatedMemberId: member3Id,
        relationType: 'child',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Emily is child of Robert
      {
        id: uuidv4(),
        memberId: member3Id,
        relatedMemberId: member4Id,
        relationType: 'child',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // Create activity log
    await queryInterface.bulkInsert('ActivityLogs', [
      {
        id: uuidv4(),
        userId: userId,
        familyId: familyId,
        action: 'SEED_DATA',
        entityType: 'family',
        entityId: familyId,
        description: 'Demo data seeded for testing',
        createdAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    // Remove demo data
    await queryInterface.bulkDelete('ActivityLogs', { action: 'SEED_DATA' });
    await queryInterface.bulkDelete('Relationships', null, {});
    await queryInterface.bulkDelete('Members', null, {});
    await queryInterface.bulkDelete('Families', { name: 'Smith Family' });
    await queryInterface.bulkDelete('Users', { email: 'demo@familytree.com' });
  },
};
