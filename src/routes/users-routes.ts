import {Router} from 'express';
import {createdUser,getAllUsers,getByID,updateUser,patchUser,deleteUser}
from "../controllers/user-controller"

const userRoutes=Router();
userRoutes.get('/users',getAllUsers);
userRoutes.get('/users/:id',getByID);
userRoutes.post('/createuser',createdUser)
userRoutes.put('/updateuser/:id',updateUser)
userRoutes.patch('/partialUpdate/:id',patchUser)
userRoutes.delete('/deleteUser/:id',deleteUser)


export default userRoutes;