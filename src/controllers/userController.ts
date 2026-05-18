import { Response } from 'express';
import { AuthRequest } from '../middleware/rbacMiddleware';
import { getAllUsers, createUser, deleteUser } from '../models/userModel';

export const listUsers = async (req: AuthRequest, res: Response) => {
    try {
        const users = await getAllUsers();
        res.render('layouts/main', {
            title: 'User Management',
            body: '../users/list', // Path relatif dari folder layouts/main.ejs menuju file list.ejs
            users,
            userRole: req.user?.role_id
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading users');
    }
};

export const storeUser = async (req: AuthRequest, res: Response) => {
    try {
        await createUser({
            username: req.body.username,
            role_id: parseInt(req.body.role_id)
        });
        res.redirect('/users');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error creating user');
    }
};

export const removeUser = async (req: AuthRequest, res: Response) => {
    try {
        await deleteUser(parseInt(req.params.id));
        res.redirect('/users');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting user');
    }
};