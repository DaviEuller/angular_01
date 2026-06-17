import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';


@Component({
    template: `
        <div class="mb-4 p-8">
            <p-card header="Simple Card">
                <p class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                    quas!
                </p>
            </p-card>
        </div>
    `,
    standalone: true,
    imports: [CardModule]
})
export class CardBasicDemo {}

@Component({
    selector: 'app-input',
    standalone: true,
    templateUrl: './input.html',
    styleUrls: ['./input.css'],
    imports: [ButtonModule, InputTextModule, ReactiveFormsModule]
})
export class InputComponent {
    form: FormGroup;

    constructor(private fb: FormBuilder) {
        this.form = this.fb.group({
            username: [''],
            email: [''],
            password: ['']
        });
    }

    submit() {
        if (this.form.valid) {
            console.log('Form data:', this.form.value);
            alert('Formulário enviado!\n' + JSON.stringify(this.form.value, null, 2));
        }
    }
}