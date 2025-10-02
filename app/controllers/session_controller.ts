import User from '#models/user'
import { createUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  async store({ request, response }: HttpContext) {
    const { firstName, name, email, password, passwordConfirmation } = request.only([
      'firstName',
      'name',
      'email',
      'password',
      'passwordConfirmation',
    ])

    if (password !== passwordConfirmation) {
      return response.status(400).json({ message: 'The passwords are not equals' })
    }

    try {
      await createUserValidator.validate({
        firstName,
        name,
        email,
        password,
        passwordConfirmation,
      })
      await User.create({ firstName, name, email, password })
      return response.redirect().toPath('/login')
    } catch (error) {
      return response.status(400).json({ message: error.message })
    }
  }

  async logUser({ request, response, auth }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    try {
      const user = await User.verifyCredentials(email, password)
      await auth.use('web').login(user)
      response.redirect('/posts')
    } catch (error) {
      return response.abort('Invalid credentials')
    }
  }
  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect().toPath('/login')
  }
}
