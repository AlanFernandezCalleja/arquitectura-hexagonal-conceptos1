import { Router } from "express";
// import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { ExpressUserController } from "./ExpressUserController";

const controller = new ExpressUserController()


const ExpressUserRouter = Router();

ExpressUserRouter.get("/user/get-all/", controller.getAll);
ExpressUserRouter.get("/user/get-user/:id", controller.getOneById);
ExpressUserRouter.post("/user/new-user/", controller.create);
ExpressUserRouter.put("/user/update-user/",controller.edit);
ExpressUserRouter.delete("/user/delete-by-id/:id", controller.delete);


export {ExpressUserRouter};