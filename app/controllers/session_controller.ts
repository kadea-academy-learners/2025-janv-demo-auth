import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class SessionController {
  async signUp(ctx: HttpContext) {
    const { firstName, email, lastName, password } = ctx.request.only([
      'firstName',
      'lastName',
      'email',
      'password',
    ])

    const userCreated = await User.create({
      firstName,
      name: lastName,
      email,
      password,
    })

    return ctx.response.redirect('/login')
  }

  async login(ctx: HttpContext) {}

  async logout(ctx: HttpContext) {}

  async reset(ctx: HttpContext) {}
}
