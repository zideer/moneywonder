import '../../client/base.js'
import '../../styles/tools.css'
import { mountSupplyDemand } from '../../tools/supply-demand.js'

const app = document.querySelector('[data-tool="supply-demand"]')
if (app) mountSupplyDemand(app)
