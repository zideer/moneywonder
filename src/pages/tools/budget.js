import '../../client/base.js'
import '../../styles/tools.css'
import { mountBudget } from '../../tools/budget.js'

const app = document.querySelector('[data-tool="budget"]')
if (app) mountBudget(app)
