import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import profilesRouter from "./profiles";
import interestsRouter from "./interests";
import membershipsRouter from "./memberships";
import businessesRouter from "./businesses";
import advertisementsRouter from "./advertisements";
import storiesRouter from "./stories";
import eventsRouter from "./events";
import blogRouter from "./blog";
import statsRouter from "./stats";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/profiles", profilesRouter);
router.use("/interests", interestsRouter);
router.use("/memberships", membershipsRouter);
router.use("/businesses", businessesRouter);
router.use("/advertisements", advertisementsRouter);
router.use("/stories", storiesRouter);
router.use("/events", eventsRouter);
router.use("/blog", blogRouter);
router.use("/stats", statsRouter);
router.use("/admin", adminRouter);

export default router;
