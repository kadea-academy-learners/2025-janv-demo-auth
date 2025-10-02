import { createPostValidator, updatePostValidator } from '#validators/post'
import type { HttpContext } from '@adonisjs/core/http'
import Post from '#models/post'

export default class PostsController {
  async index({ view }: HttpContext) {
    const posts = await Post.query().orderBy('created_at', 'desc')
    return view.render('pages/posts', { posts })
  }

  async store({ request }: HttpContext) {
    console.log('Hello')

    const data = request.all()
    const payload = await createPostValidator.validate(data)
    console.log(payload)

    return payload
  }

  async update({ request }: HttpContext) {
    const data = request.all()
    const payload = await updatePostValidator.validate(data)
    return payload
  }
}
