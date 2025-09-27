import User from "../models/User.js";

class UserRepository {
    async create(user) {
        return await User.create(user);
    }
    async update(userId, postData){
        return await User.findByIdAndUpdate(userId, postData, {new: true, runValidators: true})
    }

    async findAll() {
        return await User.find();
    }

    async findById(id) {
        return await User.findById(id);
    }
}

export default new UserRepository();
