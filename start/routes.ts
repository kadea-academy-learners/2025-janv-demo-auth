/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const PostsController = () => import('#controllers/posts_controller')
const SessionController = () => import('#controllers/session_controller')

// Page de création de post
router.on('/').render('pages/home')
router.on('/posts/create').render('pages/home')

// Page de liste des posts
router.get('/posts', [PostsController, 'index'])

// Pages d'authentification
router.on('/login').render('pages/login')
router.on('/signup').render('pages/signup')

// ------------- API Route -------------------
// Post Routes
router.post('posts', [PostsController, 'store'])
router.put('posts/:id', [PostsController, 'update'])

// Auth Routes
router.post('/signup', [SessionController, 'signUp'])
