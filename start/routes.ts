/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import TeachersController from '#controllers/teachers_controller'
import { teacherValidator } from '#validators/teacher'

// Homepage - Liste des enseignants
// Route doit être accessible à un utilisateur authentifié et non authentifié
router.get('/', [TeachersController, 'index']).as('home')

// Route permettant de voir les détails d'un enseignant
// Route doit être accessible à un utilisateur authentifié et non authentifié
router.get('/teacher/:id/show', [TeachersController, 'show']).as('teacher.show')

// Routes doit être accessible uniquement aux utilisateurs non authentifiés
router
  .group(() => {
    // Route permettant d'afficher le formulaire pour se connecter
    router.get('login', [controllers.Session, 'create'])

    // Route permettant de se connnecter
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

// Routes doit être accessible uniquement aux utilisateurs athentifiés
router
  .group(() => {
    // Route permettant d'afficher le formulaire permettant l'ajout d'un enseignant
    router.get('/teacher/add', [TeachersController, 'create']).as('teacher.create')

    // Route permettant l'ajout de l'enseignant
    router.post('/teacher/add', [TeachersController, 'store']).as('teacher.store')

    // Route permettant d'afficher le formulaire permettant la mise à jour d'un enseignant
    router.get('/teacher/:id/edit', [TeachersController, 'edit']).as('teacher.edit')

    // Route permettant la modification de l'enseignant
    router.put('/teacher/:id/update', [TeachersController, 'update']).as('teacher.update')

    // Route permettant de supprimer un enseignant
    router.delete('/teacher/:id/destroy', [TeachersController, 'destroy']).as('teacher.destroy')

    // Route permettan de se déconnecter
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
