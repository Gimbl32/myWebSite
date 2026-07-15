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

    getUsers() : Observable<IUser[]>
    {
        return this.http.get<IUser[]>(environment.apiUrl);
    }

    addNewUser(newUser: IUser) : Observable<boolean>
    {
       return  this.http.post<boolean>(environment.apiUrl , newUser);
    }
}
