import vine from '@vinejs/vine'

export const createUserValidator = vine.compile(
  vine.object({
    firstName: vine.string().trim().minLength(3).maxLength(15),
    name: vine.string().trim().minLength(3),
    email: vine.string().trim().email(),
    password: vine.string().trim().minLength(6),
    passwordConfirmation: vine.string().trim().minLength(6),
  })
)
