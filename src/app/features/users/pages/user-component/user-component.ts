import { Component , OnInit,  signal } from '@angular/core';
import { IUser} from '../../../../core/models/user.model/user.model'; 
import { UserService } from '../../../../core/services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule  } from '@angular/forms';

@Component({
  selector: 'app-user-component',
  imports: [ CommonModule],
  standalone: true,
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})

export class UserComponent implements OnInit
{
  
  users = signal<IUser[]>([]);

  constructor(public userService : UserService
) {}

    ngOnInit(): void {
      
      this.showUsers();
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
}

