import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private API = 'http://26.251.234.116:8000/api';

    constructor(private http: HttpClient) {}

    sendCode(email: string) {
        return this.http.post(`${this.API}/login/send-code`, { email });
    }

    verifyCode(email: string, code: string) {
        return this.http.post(`${this.API}/login/verify-code`, {
            email,
            code
        });
    }
}