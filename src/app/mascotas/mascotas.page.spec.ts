import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { firstValueFrom, of } from 'rxjs';
import { FirebaseService } from '../services/firebase';
import { MascotasPage } from './mascotas.page';

const mascota = (nombre: string, especie: string) => ({ id: nombre, nombre, especie, edad: 2, descripcion: '', imagen: '' });

describe('MascotasPage', () => {
  let page: MascotasPage;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MascotasPage],
      providers: [
        provideRouter([]),
        {
          provide: FirebaseService,
          useValue: {
            getUserState: () => of(null),
            obtenerMascotas: () => of([mascota('Luna', 'Gato'), mascota('Rocky', 'Perro'), mascota('Lola', 'Perro')]),
          },
        },
      ],
    });
    page = TestBed.createComponent(MascotasPage).componentInstance;
    page.ngOnInit();
  });

  const nombres = async () => (await firstValueFrom(page.mascotasFiltradas$)).map((m) => m.nombre);

  it('muestra todas las mascotas al entrar', async () => {
    expect(await nombres()).toEqual(['Luna', 'Rocky', 'Lola']);
  });

  it('filtra por especie', async () => {
    page.onFilterChange({ detail: { value: 'Perro' } });
    expect(await nombres()).toEqual(['Rocky', 'Lola']);
  });

  it('busca por nombre sin distinguir mayúsculas', async () => {
    page.onSearchChange({ detail: { value: 'LU' } });
    expect(await nombres()).toEqual(['Luna']);
  });

  it('combina búsqueda y especie', async () => {
    page.onSearchChange({ detail: { value: 'l' } });
    page.onFilterChange({ detail: { value: 'Perro' } });
    expect(await nombres()).toEqual(['Lola']);
  });
});
