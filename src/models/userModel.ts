import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User extends RowDataPacket {
    id: number;
    username: string;
    role_id: number;
    role_name?: string;
}

export const getAllUsers = async (): Promise<User[]> => {
    const [rows] = await pool.query<User[]>(
        `SELECT u.*, r.name as role_name FROM users u 
         LEFT JOIN roles r ON u.role_id = r.id`
    );
    return rows;
};

export const createUser = async (userData: { username: string; role_id: number }): Promise<ResultSetHeader> => {
    // Default password menggunakan placeholder (kosong/hashed string biasa untuk keperluan demo awal)
    const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)',
        [userData.username, 'defaultpassword123', userData.role_id]
    );
    return result;
};

export const deleteUser = async (id: number): Promise<ResultSetHeader> => {
    const [result] = await pool.query<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
    return result;
};