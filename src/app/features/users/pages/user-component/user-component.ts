import { Component , OnInit,  signal  } from '@angular/core';
import { IUser} from '../../../../core/models/user.model/user.model'; 
import { UserService } from '../../../../core/services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule  } from '@angular/forms';



@Component({
  selector: 'app-user-component',
  imports: [ CommonModule ,FormsModule],
  standalone: true,
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})

export class UserComponent implements OnInit
{

    user: IUser = {  
    name: '',
    email: '',
    age: null,
  };

  
  users = signal<IUser[]>([]);

  EditUser : IUser = {
    id: '',
    name: '', 
    email: '',
    age: null,
  };

  UserID: string = '';
    

 SearchingUser = signal<IUser | null>(null);

  constructor( public userService : UserService) {}

    ngOnInit(): void {
      
      this.showUsers();
    }

    showThisUser(): void {

    this.userService.getUser(this.UserID).subscribe({

      next: user => {
        this.SearchingUser.set(user);
         
      },

      error: err => {
        console.error(err);
      }

         });

    }

    showUsers(): void{
      
      this.userService.getUsers().subscribe({
      next: users => {
  
      this.users.set(users);

      },
      error:err => {
        console.error("Error" , err)
      }
      });
      
    }

    CreateNewUser() : void {
        

        this.userService.addNewUser(this.user).subscribe({
        next: user => {
        if (user)
        {
            console.log("The new user is : " , user.name , " | " , user.email , " | " , user.age , " | " , user.id );
            this.users.update(users=>[...users ,  user]);          
        }
        },
        error:err => {
          console.error("Error", err)
        }
      });
      
    }

    deleteThisUser() : void {
      this.userService.deleteUser(this.user).subscribe({
        next: result => {
          
             console.log("Is the enemy deleted? " , result);
             this.users.update(users=>users.filter(u => u.id !== this.user.id));
             this.user.id = '';
            
        },

        error:err =>{
          console.error("Error" , err);
        }
      });
    }

    editThisUser() : void {
      
      this.userService.editUser(this.EditUser).subscribe({
        next: user=> {
            console.log("Edited user are " , user);
            this.showUsers();
            this.EditUser.id = '';
            this.EditUser.email = '';
            this.EditUser.name = '';
            this.EditUser.age = 0;
        },
          
        error:err =>{
          console.error("Error" , err);
        }
      });
    } 
}

