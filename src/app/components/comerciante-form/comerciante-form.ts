import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Merchant } from '../../models/merchant.model';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MerchantService } from '../../services/comerciante';
import { Router } from '@angular/router';

@Component({
  selector: 'app-comerciante-form',
  imports: [FormField],
  templateUrl: './comerciante-form.html',
  styleUrl: './comerciante-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComercianteForm {
  merchantForm = signal<Merchant>({
    name: '',
    municipality: '',
    phone: '',
    email: '',
    recordDate: new Date(),
    state: ''
  });

  merchantFormSave = form(this.merchantForm, (shemaPath) => {
    required(shemaPath.name, { message: 'Razon social es requerido' });
    required(shemaPath.municipality, { message: 'Seleccione un municipio' });
    required(shemaPath.email, { message: 'El campo de correo electronico es requerido' });
    email(shemaPath.email, { message: 'Ingrese un correo electronico valido' });
  });

  constructor(private merchanServ: MerchantService, private router: Router) {}


  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.merchantFormSave, {
      action: async () => {
        const credentials = this.merchantForm();
        this.merchanServ.createMerchant(credentials).subscribe({
          next: (res) => {
            if(res) {
              this.router.navigate(['/comercioList']);
            }
          },
          error: (err) => console.error('Registro no exitoso', err)
        });
      },
    });
  }

}
