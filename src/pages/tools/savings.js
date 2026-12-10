import '../../client/base.js'
import '../../styles/tools.css'
import { mountSavings } from '../../tools/savings.js'

const app = document.querySelector('[data-tool="savings"]')
if (app) mountSavings(app)
