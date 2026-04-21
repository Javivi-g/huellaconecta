import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminMascotasPage } from './admin-mascotas.page';

describe('AdminMascotasPage', () => {
  let component: AdminMascotasPage;
  let fixture: ComponentFixture<AdminMascotasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminMascotasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
