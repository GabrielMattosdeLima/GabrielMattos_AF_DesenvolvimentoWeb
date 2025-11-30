import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTransacao } from './form-transacao';

describe('FormTransacao', () => {
  let component: FormTransacao;
  let fixture: ComponentFixture<FormTransacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTransacao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTransacao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
