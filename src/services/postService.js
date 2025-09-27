import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        return await postRepository.create({ ...postData, user: user._id });
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostsByUser(userId) {
        return await postRepository.findByUser(userId);
    }

    async getPostById(postId) {
        const post = await postRepository.findById(postId);
        if (!post) throw new Error("Post no encontrado");
        return post;
    }

    async updatePost(postId, postData) {
        const post = await postRepository.update(postId, postData);
        if (!post) throw new Error("Post no encontrado o no se pudo actualizar");
        return post;
    }

    async deletePost(postId) {
        const result = await postRepository.delete(postId);
        if (!result) throw new Error("Post no encontrado o no se pudo eliminar");
        return result;
    }
}

export default new PostService();