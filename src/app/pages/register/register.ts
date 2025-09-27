import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink,FormsModule ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
    registerObj: any = {
        UserId : 0,

        Name : "", 

        Email : "", 

        Phone : "", 

        Password : "", 

        CreatedDate : "",
    }

    http = inject(HttpClient);

    onRegister() {
        console.log(this.registerObj);
    }
}
