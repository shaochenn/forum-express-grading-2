'use strict'

if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config()
}

const faker = require('faker')
const { fetchFoodImages } = require('../helpers/image-helpers')

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const images = await fetchFoodImages('restaurant food', 50)
    await queryInterface.bulkInsert('Restaurants',
      Array.from({ length: 50 }, (_, index) => ({
        name: faker.company.companyName(),
        tel: faker.phone.phoneNumber(),
        address: faker.address.streetAddress(),
        opening_hours: '08:00',
        image: images[index % images.length],
        description: faker.lorem.text(),
        created_at: new Date(),
        updated_at: new Date()
      })), {})
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Restaurants', {})
  }
}
