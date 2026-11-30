import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Création de users
    await User.createMany([
      { fullName: 'John Doe', email: 'john.doe@eduvaud.ch', password: 'user1234', isAdmin: false },
      { fullName: 'Jane Doe', email: 'jane.doe@eduvaud.ch', password: 'admin1234', isAdmin: true },
    ])
  }
}
