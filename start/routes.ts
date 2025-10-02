/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const PostsController = () => import('#controllers/posts_controller')
const SessionController = () => import('#controllers/session_controller')

// Page de création de post
router.on('/').render('pages/home')
router.on('/posts/create').render('pages/home')

// Page de liste des posts
// router.get('/posts', [PostsController, 'index'])
router.get('/posts', [PostsController, 'index']).use(middleware.auth())

// Pages d'authentification
router.on('/login').render('pages/login')
router.on('/signup').render('pages/signup')
router.post('/signup', [SessionController, 'store'])
router.post('/login', [SessionController, 'logUser'])
router.get('/logout', [SessionController, 'logout'])

// ------------- API Route -------------------
// Post Routes
router.post('posts', [PostsController, 'store'])
router.put('posts/:id', [PostsController, 'update'])
