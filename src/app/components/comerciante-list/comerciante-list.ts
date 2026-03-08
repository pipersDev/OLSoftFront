import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';
import { MerchantService } from '../../services/comerciante';
import { CommonModule } from '@angular/common';
import { Merchant } from '../../models/merchant.model';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { ComercianteFormEdit } from '../comerciante-form-edit/comerciante-form-edit';

@Component({
  selector: 'app-comerciante-list',
  imports: [FormsModule, NgbPagination, CommonModule],
  templateUrl: './comerciante-list.html',
  styleUrl: './comerciante-list.css',
})
export class ComercianteList {
  page = 0;
  pageSize = 5;
  collectionSize: number = 0;
  merchantList$ = new BehaviorSubject<Merchant[]>([]);
  merchantList: Merchant[] = [];
  private modalService = inject(NgbModal);

  constructor(
    private merchanServ: MerchantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getMerchants();
  }

  async getMerchants() {
    this.merchanServ.getMerchants().subscribe({
      next: (res) => {
        this.merchantList$.next(res);
        this.merchantList = res;
        this.collectionSize = res.length;
        this.refreshMerchants();
      }
    });
  }

  refreshMerchants() {
    this.merchantList$.next(
      this.merchantList.slice(
        (this.page - 1) * this.pageSize,
        (this.page - 1) * this.pageSize + this.pageSize,
      )
    );
  }

  updateMerchant(merchant: Merchant) {
    const refModal = this.modalService.open(ComercianteFormEdit);
    refModal.componentInstance.data = merchant;
    refModal.result.then(
      (result) => {
        refModal.dismiss();
        this.getMerchants();
      }
    );
  }

  deleteMerchant(merchant: Merchant) {}
}
