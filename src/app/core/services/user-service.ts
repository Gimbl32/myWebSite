import { Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IUser } from '../models/user.model/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    constructor(private http: HttpClient) {}    

    getUser(someUser : IUser) : Observable<IUser>
    {
        return this.http.get<IUser>(environment.apiUrl + someUser.id!)
    }
    
    getUsers() : Observable<IUser[]>
    {
        return this.http.get<IUser[]>(environment.apiUrl);
    }

    addNewUser(newUser: IUser) : Observable<IUser>
    {  
       return  this.http.post<IUser>(environment.apiUrl , newUser); 
    }

    deleteUser(someUser : IUser) : Observable<boolean>
    {
        return this.http.delete<boolean>(environment.apiUrl + someUser.id!);
    }

    editUser(someUser : IUser) : Observable<IUser>
    {
        return this.http.put<IUser>(environment.apiUrl + someUser.id! , someUser)
    }
}

