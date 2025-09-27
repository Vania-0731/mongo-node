import postService from "../services/postService.js";

class PostController {
    async showCreateForm(req, res) {
        try {
            res.render("posts/create");
        } catch (error) {
            res.redirect("/posts?error=Error al cargar formulario");
        }
    }

    async create(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            const postData = {
                title,
                content,
                hashtags: hashtags ? hashtags.split(',').map(tag => tag.trim()) : [],
                imageUrl,
                user: userId,
                updatedAt: new Date()
            };
            const post = await postService.createPost(userId, postData);
            res.redirect("/posts?success=Post creado exitosamente");
        } catch (error) {
            res.redirect("/posts?error=" + encodeURIComponent(error.message));
        }
    }

    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            const success = req.query.success;
            const error = req.query.error;
            res.render("posts", { posts, success, error });
        } catch (error) {
            res.render("posts", { posts: [], error: error.message });
        }
    }


    async showEditForm(req, res) {
        try {
            const { postId } = req.params;
            const post = await postService.getPostById(postId);
            res.render("posts/edit", { post });
        } catch (error) {
            res.redirect("/posts?error=" + encodeURIComponent(error.message));
        }
    }

    async updatePost(req, res) {
        try {
            const { postId } = req.params;
            const { title, content, hashtags, imageUrl } = req.body;
            const postData = {
                title,
                content,
                hashtags: hashtags ? hashtags.split(',').map(tag => tag.trim()) : [],
                imageUrl,
                updatedAt: new Date()
            };
            const post = await postService.updatePost(postId, postData);
            res.redirect("/posts?success=Post actualizado exitosamente");
        } catch (error) {
            res.redirect("/posts?error=" + encodeURIComponent(error.message));
        }
    }

    async deletePost(req, res) {
        try {
            const { postId } = req.params;
            await postService.deletePost(postId);
            res.redirect("/posts?success=Post eliminado exitosamente");
        } catch (error) {
            res.redirect("/posts?error=" + encodeURIComponent(error.message));
        }
    }
}

export default new PostController();
