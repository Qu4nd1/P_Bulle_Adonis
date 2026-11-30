import User from '#models/user'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

export default class TeacherPolicy extends BasePolicy {
  /**
   * Seul un admin peut créer un enseignant
   */
  create(user: User): AuthorizerResponse {
    // Utilisation des !! pour convertir le 0 ou 1 (retourner par isAdmin) en
    Boolean
    return !!user.isAdmin
  }
  /**
   * Seul un admin peut modifier un enseignant
   */
  edit(user: User): AuthorizerResponse {
    return !!user.isAdmin
  }
  /**
   * Seul un admin peut supprimer un enseignant
   */
  destroy(user: User): AuthorizerResponse {
    return !!user.isAdmin
  }
}
