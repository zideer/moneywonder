import '../../client/base.js'
import '../../styles/tools.css'
import { mountBusiness } from '../../tools/business.js'

const app = document.querySelector('[data-tool="business-simulator"]')
if (app) mountBusiness(app)
