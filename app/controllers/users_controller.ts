
import type { HttpContext } from '@adonisjs/core/http'

interface User {
  id: number
  name: string
  email: string
}


export default class UsersController {

  private static usersList: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' }
  ];

  public async index({ view }: HttpContext) {

    return view.render('pages/home', { users: UsersController.usersList })
  }

  public async adduser ({request, view}: HttpContext) {""
    const name = request.input('name');
    const email = request.input('email');

    const newUser = {
      id: UsersController.usersList.length + 1,
      name,
      email
    };

    UsersController.usersList.push(newUser);
    return view.render('pages/home', { users: UsersController.usersList });
  }

  public async delete({params, view}: HttpContext) {
    const userid = params.id;
    UsersController.usersList = UsersController.usersList.filter(user=> user.id !== Number(userid));
    return view.render('pages/home', { users: UsersController.usersList });
  }
}
