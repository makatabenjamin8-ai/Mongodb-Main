import {getUserProfile, updateUserProfile, deleteUserProfile} from "../services/userServices.js";


export const fetchProfile = async (req, res) => {
    try {
        const user = await getUserProfile(req.params.id);
        if (!user) {
            throw new Error("User not found");
        }
        res.status(200).json({ user })
    } catch (error) {
        res.status(404).json({ "message": error.message })
    }
}


export const updateUser = async (req, res) => {
    try {
        const user = await updateUserProfile(req.params.id, req.body);
        if (!user) {
            throw new Error("User not found");
        }
        res.status(200).json({ user })
    } catch (error) {
        res.status(404).json({ message: error.message })
    }
}


export const deleteUser = async (req, res) => {
    try {
        const user = await deleteUserProfile(req.params.id);
        if (!user) {
            throw new Error("User not found");
        }
        res.status(200).json({ user })
    } catch (error) {
        res.status(404).json({ message: error.message })
    }
}