import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CurriculoService } from '../services/curriculo.service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-curriculo-form',
  templateUrl: './curriculo-form.component.html',
  styleUrls: ['./curriculo-form.component.css']
})
export class CurriculoFormComponent implements OnInit {

  curriculoForm!: FormGroup;
  arquivoCurriculo: File | null = null;

  constructor(
    private fb: FormBuilder,
    private service: CurriculoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.curriculoForm = this.fb.group({
      resumo: ['', Validators.required],
      linkedin: ['', Validators.required],
      github: ['', Validators.required],
      portfolio: ['', Validators.required],
      usuarioId: [1],
      tecnologias: this.fb.array([]),
      formacoes: this.fb.array([]),
      experiencias: this.fb.array([]),
      idiomas: this.fb.array([])
    });

    this.addTecnologia();
    this.addFormacao();
    this.addExperiencia();
    this.addIdioma();
  }

  get tecnologias(): FormArray {
    return this.curriculoForm.get('tecnologias') as FormArray;
  }

  get formacoes(): FormArray {
    return this.curriculoForm.get('formacoes') as FormArray;
  }

  get experiencias(): FormArray {
    return this.curriculoForm.get('experiencias') as FormArray;
  }

  get idiomas(): FormArray {
    return this.curriculoForm.get('idiomas') as FormArray;
  }

  addTecnologia(): void {
    this.tecnologias.push(this.fb.control('', Validators.required));
  }

  addFormacao(): void {
    this.formacoes.push(this.fb.group({
      instituicao: ['', Validators.required],
      curso: ['', Validators.required],
      grau: ['', Validators.required],
      inicioAno: [null, Validators.required],
      conclusaoAno: [null, Validators.required]
    }));
  }

  addExperiencia(): void {
    this.experiencias.push(this.fb.group({
      empresa: ['', Validators.required],
      cargo: ['', Validators.required],
      descricao: ['', Validators.required],
      inicio: ['', Validators.required],
      fim: [''],
      atual: [false]
    }));
  }

  addIdioma(): void {
    this.idiomas.push(this.fb.group({
      idioma: ['', Validators.required],
      nivel: ['', Validators.required]
    }));
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if(file) {
      this.arquivoCurriculo = file;
    }
  }

  onSubmit(): void {
  if (this.curriculoForm.invalid) return;

  const formData = new FormData();

  const curriculoJson = {
    resumo: this.curriculoForm.get('resumo')?.value,
    linkedin: this.curriculoForm.get('linkedin')?.value,
    github: this.curriculoForm.get('github')?.value,
    portfolio: this.curriculoForm.get('portfolio')?.value,
    usuarioId: this.curriculoForm.get('usuarioId')?.value,
    tecnologias: this.tecnologias.value.map((nome: string) => ({ nome })),
    formacoes: this.formacoes.value,
    experiencias: this.experiencias.value,
    idiomas: this.idiomas.value,
  };

  formData.append('curriculo', new Blob([JSON.stringify(curriculoJson)], { type: 'application/json' }));

  if (this.arquivoCurriculo) {
    formData.append('arquivo', this.arquivoCurriculo);
  }
  for (const [key, value] of (formData as any).entries()) {
      console.log('dados',`${key}:`, value);
    }

  this.service.salvarCurriculo(formData).subscribe({
    next: () => {
      alert('Currículo salvo com sucesso!');
      this.router.navigate(['/curriculo/cadastro']);
    },
    error: (err: HttpErrorResponse) => {
      console.error('Erro ao salvar currículo:', err);

      if (err.error instanceof Blob && err.error.type === 'application/json') {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const json = JSON.parse(reader.result as string);
            alert('Erro ao salvar currículo: ' + (json.message || json.mensagem || 'Erro desconhecido.'));
          } catch {
            alert('Erro ao salvar currículo: Erro inesperado no servidor.');
          }
        };
        reader.readAsText(err.error);
      } else if (typeof err.error === 'string') {
        alert('Erro ao salvar currículo: ' + err.error);
      } else if (err.error?.message || err.error?.mensagem) {
        alert('Erro ao salvar currículo: ' + (err.error.message || err.error.mensagem));
      } else {
        alert('Erro ao salvar currículo: Erro desconhecido.');
      }
    }
  });
}
}
