import '../../client/base.js'
import '../../styles/tools.css'
import { mountShopping } from '../../tools/shopping.js'

const app = document.querySelector('[data-tool="shopping-challenge"]')
if (app) mountShopping(app)
