import { Router } from 'express';
import { listUsers, storeUser, removeUser } from '../controllers/userController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

// Endpoint dan pengecekan permission masing-masing sesuai modul
router.get('/', checkPermission('user:view'), listUsers);
router.post('/', checkPermission('user:create'), storeUser);
// Mengubah dari .delete ke .post/get khusus handling form standar html jika tidak pakai Ajax/Fetch frontend
router.get('/delete/:id', checkPermission('user:delete'), removeUser);

export default router;