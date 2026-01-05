import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-car',
  templateUrl: './post-car.component.html',
  styleUrls: ['./post-car.component.scss'],
})
export class PostCarComponent {
  postCarForm!: FormGroup;
  isSpinning:boolean=false;
  selectedFile!: File;
  imagePreview!: string | ArrayBuffer | null;
  listofOption: Array<{ label: string; value: string }> = [];
  listOfBrands = ["Audi", "Bmw", "Mercedes", "Tesla", "Ford", "Fiat", "Toyota", "Jeep", "Porsche", "Ferrari", "RangeRover", "Lamborghini"];
  listOfType = ["Benzina", "Diesel", "Ibrida", "Elettrica", "Metano"];
  listOfColor = ["Bianco", "Nero", "Rosso", "Blu", "Grigio", "Verde", "Giallo"];
  listOfTransmission = ["Manuale", "Automatica"];

  constructor(private fb: FormBuilder, private adminService: AdminService, private message: NzMessageService, private router: Router){}

  ngOnInit(){
    this.postCarForm = this.fb.group({
      name: [null, Validators.required],
      brand: [null, Validators.required],
      type: [null, Validators.required],
      color: [null, Validators.required],
      transmission: [null, Validators.required],
      price: [null, Validators.required],
      description: [null, Validators.required],
      year: [null, Validators.required],
    })

}


postCar(){
  
  this.isSpinning = true;
  if(this.postCarForm){
    const formData: FormData = new FormData();

    let onlyYear = new Date(this.postCarForm?.get('year')?.value).getFullYear();

    formData.append('img', this.selectedFile);
    formData.append('brand', this.postCarForm?.get('brand')?.value ?? '');
    formData.append('name', this.postCarForm?.get('name')?.value ?? '');
    formData.append('type', this.postCarForm?.get('type')?.value ?? '');
    formData.append('color', this.postCarForm?.get('color')?.value ?? '');
    formData.append('year', onlyYear.toString());
    formData.append('transmission', this.postCarForm?.get('transmission')?.value ?? '');
    formData.append('description', this.postCarForm?.get('description')?.value ?? '');
    formData.append('price', this.postCarForm?.get('price')?.value ?? '');
    console.log(formData);
    this.adminService.postCar(formData).subscribe((res) => {
      this.isSpinning=false;
      this.message.success("Auto aggiunta", {nzDuration: 5000});
      this.router.navigateByUrl("/admin/dashboard");
      console.log(res);
    }, error => {
      this.message.error("Errore", {nzDuration: 5000})
      console.log(error);
      this.router.navigateByUrl("/admin/dashboard");
    })
  }
  
}

onFileSelected(event: any) {
  this.selectedFile = event.target.files[0];
  this.previewImage();
}

previewImage(){
  const reader = new FileReader();
  reader.onload =() => {
    this.imagePreview = reader.result;
  }
  reader.readAsDataURL(this.selectedFile);
}
}
