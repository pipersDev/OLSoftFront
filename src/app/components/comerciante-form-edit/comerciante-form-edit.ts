import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';
import { Merchant } from '../../models/merchant.model';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MerchantService } from '../../services/comerciante';
import { Router } from '@angular/router';

@Component({
  selector: 'app-comerciante-form-edit',
  imports: [FormField],
  templateUrl: './comerciante-form-edit.html',
  styleUrl: './comerciante-form-edit.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComercianteFormEdit {
  @Input() data!: Merchant;

  merchantForm = signal<Merchant>({
    name: '',
    municipality: '',
    phone: '',
    email: '',
    recordDate: new Date(),
    state: ''
  });

  merchantFormUPD = form(this.merchantForm, (shemaPath) => {
    required(shemaPath.name, { message: 'Razon social es requerido' });
    required(shemaPath.municipality, { message: 'Seleccione un municipio' });
    required(shemaPath.email, { message: 'El campo de correo electronico es requerido' });
    email(shemaPath.email, { message: 'Ingrese un correo electronico valido' });
  });

  constructor(private merchanServ: MerchantService, private router: Router) {}

  ngOnInit() {
    if (this.data !== null && this.data !== undefined) {
      this.merchantForm.set({
        recordDate: new Date(this.data.recordDate),
        name: this.data.name,
        municipality: this.data.municipality,
        phone: this.data.phone,
        email: this.data.email,
        state: this.data.state
      });
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.merchantFormUPD, {
      action: async () => {
        const credentials = this.merchantForm();
        this.merchanServ.updateMerchant(credentials.merchantId ?? 0, credentials).subscribe({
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
