import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/create", postController.showCreateForm);
router.post("/", postController.create);
router.get("/", postController.getAll);
router.get("/:postId/edit", postController.showEditForm);
router.post("/:postId/update", postController.updatePost);
router.post("/:postId/delete", postController.deletePost);

export default router;
