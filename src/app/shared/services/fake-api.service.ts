import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { IUser } from "../models/user.model";
import { catchError, EMPTY, first, take } from "rxjs";

@Injectable({ providedIn: 'root' })
export class FakeApiService {
    private readonly http = inject(HttpClient);
    private readonly FAKE_API_URL = 'https://jsonplaceholder.typicode.com';

    getUsers() {
        return this.http
            .get<IUser[]>(`${this.FAKE_API_URL}/users`)
            .pipe(
                first(),
                catchError(err => {
                    alert(err.message);
                    return EMPTY;
                })
            )
    }
}