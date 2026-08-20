import Plan from "../models/Plan.js";
import { makeCrudRouter } from "./makeCrudRouter.js";

export default makeCrudRouter(Plan, { defaultSort: { featured: -1, order: 1 } });
