import Section from '#models/section'
import Teacher from '#models/teacher'
import TeacherPolicy from '#policies/teacher_policy'
import { teacherValidator } from '#validators/teacher'
import type { HttpContext } from '@adonisjs/core/http'
import { dd } from '@adonisjs/core/services/dumper'

export default class TeachersController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    //
    // Récupérer la liste des enseignants triés par ordre alphabétique sur le nom et le prénom
    const teachers = await Teacher.query()
      .orderBy('lastname', 'asc')
      .orderBy('firstname', 'asc')
      .exec()

    // Pour obtenir des infos sur la variable teachers
    // dd(teachers)
    // Appel de la vue
    return view.render('pages/home', { teachers })
  }
  /**
   * Afficher le formulaire pour créer un nouvel enseignant
   */
  async create({ bouncer, view, session, response }: HttpContext) {
    // Vérification de la policy (ou règle d'autorisation)
    if (await bouncer.with(TeacherPolicy).denies('create')) {
      session.flash('error', 'Vous devez avoir les droits admin pour accéder à cette page')
      return response.redirect().toRoute('home')
    }
    // Récupération des sections triées par le nom
    const sections = await Section.query().orderBy('name', 'asc')
    // Appel de la vue
    return view.render('pages/teachers/create', { title: "Ajout d'un enseignant", sections })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, session, response }: HttpContext) {
    // Validation des données saisies par l'utilisateur
    const { gender, firstname, lastname, nickname, origine, sectionId } =
      await request.validateUsing(teacherValidator)

    // Création du nouvel enseignant
    const teacher = await Teacher.create({
      gender,
      firstname,
      lastname,
      nickname,
      origine,
      sectionId,
    })

    // Afficher un message à l'utilisateur
    session.flash(
      'success',
      `Le nouvel enseignant ${teacher.lastname} ${teacher.firstname} a été ajouté avec succès !`
    )

    // Rediriger vers la homepage
    return response.redirect().toRoute('home')
  }

  /**
   * Show individual record
   */
  async show({ params, view }: HttpContext) {
    // Sélectionner l'enseignant dont on veut afficher les détails
    const teacher = await Teacher.query().where('id', params.id).preload('section').firstOrFail()
    // Afficher la vue
    return view.render('pages/teachers/show.edge', { title: "Détail d'un enseignant", teacher })
  }

  /**
   * Edit individual record
   */
  async edit({ bouncer, session, params, view }: HttpContext) {
    // Véridication de la policy (ou règle d'authorisation)
    if (await bouncer.with(TeacherPolicy).denies('edit')) {
      session.flash('error', 'Vous devez avoir les droits admin pour accéder à cette page')
    }
    // Sélectionner l'enseignant dont on veut mettre à jour des informations
    const teacher = await Teacher.findOrFail(params.id)

    // Récupération des sections triées par le nom
    const sections = await Section.query().orderBy('name', 'asc')

    // Afficher la vue
    return view.render('pages/teachers/edit.edge', {
      title: 'Modifier un enseignant',
      teacher,
      sections,
    })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, session, response }: HttpContext) {
    // Validation des données saisies par l'utilisateur
    const { gender, firstname, lastname, nickname, origine, sectionId } =
      await request.validateUsing(teacherValidator)

    // Sélectionner l'enseignant dont on veut mettre à jour des informations
    const teacher = await Teacher.findOrFail(params.id)

    // Met à jour les infos de l'enseignant (mais sans persister les données)
    teacher.merge({
      gender,
      firstname,
      lastname,
      nickname,
      origine,
      sectionId,
    })

    // Sauve les données en DB (persister)
    const teacherUpdated = await teacher.save()

    // Afficher un message à l'utilisateur
    session.flash(
      'success',
      `L'enseignant ${teacherUpdated.lastname} ${teacherUpdated.firstname} a été mis à jour avec succès !`
    )

    // Redirige l'utilisateur sur la home
    return response.redirect().toRoute('home')
  }

  /**
   * Delete record
   */
  async destroy({ bouncer, params, session, response }: HttpContext) {
    // Véridication de la policy (ou règle d'authorisation)
    if (await bouncer.with(TeacherPolicy).denies('destroy')) {
      session.flash('error', 'Vous devez avoir les droits admin pour accéder à cette page')
    }
    // Sélectionne l'enseignant à supprimer
    const teacher = await Teacher.findOrFail(params.id)

    // Supprime l'enseignant
    await teacher.delete()

    // Afficher un message à l'utilisateur
    session.flash(
      'success',
      `L'enseignant ${teacher.lastname} ${teacher.firstname} a été supprimé avec succès !`
    )

    // Redirige l'utilsiateur sur la home
    return response.redirect().toRoute('home')
  }
}
