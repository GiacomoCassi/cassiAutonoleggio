import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-update-car',
  templateUrl: './update-car.component.html',
  styleUrls: ['./update-car.component.scss']
})
export class UpdateCarComponent {

  carId!: number;
  imgChanged:boolean = false;
  selectedFile:any;
  imagePreview:string | ArrayBuffer | null | undefined;
  existingImage: string | null = null;  
  isSpinning: boolean=false;
  updateForm!:FormGroup;
  listofOption: Array<{ label: string; value: string }> = [];
  listOfBrands = ["Audi", "Bmw", "Mercedes", "Tesla", "Ford", "Fiat", "Toyota", "Jeep", "Porsche", "Ferrari", "RangeRover", "Lamborghini"];
  listOfType = ["Benzina", "Diesel", "Ibrida", "Elettrica", "Metano"];
  listOfColor = ["Bianco", "Nero", "Rosso", "Blu", "Grigio", "Verde", "Giallo"];
  listOfTransmission = ["Manuale", "Automatica"];
  constructor(private adminService: AdminService, private activateRoute: ActivatedRoute, private fb: FormBuilder, private message: NzMessageService, private router: Router){}

  

  ngOnInit(){
    this.carId=this.activateRoute.snapshot.params["id"];
    this.updateForm = this.fb.group({
      name: [null, Validators.required],
      brand: [null, Validators.required],
      type: [null, Validators.required],
      color: [null, Validators.required],
      transmission: [null, Validators.required],
      price: [null, Validators.required],
      description: [null, Validators.required],
      year: [null, Validators.required],
    })
    this.getCarById();
  }

  getCarById(){
    this.isSpinning = true;
    this.adminService.getCarById(this.carId).subscribe((res) => {
      //console.log(res);
      this.isSpinning = false;
      const carDto = res;
      this.existingImage = 'data:image/jpeg;base64' + res.returnedImage;
      console.log(carDto);
      this.updateForm.patchValue(carDto);
    })
  }

  onFileSelected(event:any){
    this.selectedFile = event.target.files[0];
    this.imgChanged = true;
    this.existingImage = null;
    this.previewImage();
  }

  previewImage(){
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
    }
    reader.readAsDataURL(this.selectedFile);
  }

  updateCar(){
    this.isSpinning = true;
    if (this.updateForm) {
      const formData: FormData = new FormData();
      if(this.imgChanged && this.selectedFile){
        formData.append('img', this.selectedFile);
      }
      
      let onlyYear = new Date(this.updateForm?.get('year')?.value).getFullYear();

      formData.append('brand', this.updateForm?.get('brand')?.value ?? '');
      formData.append('name', this.updateForm?.get('name')?.value ?? '');
      formData.append('type', this.updateForm?.get('type')?.value ?? '');
      formData.append('color', this.updateForm?.get('color')?.value ?? '');
      formData.append('year', onlyYear.toString());
      formData.append('transmission', this.updateForm?.get('transmission')?.value ?? '');
      formData.append('description', this.updateForm?.get('description')?.value ?? '');
      formData.append('price', this.updateForm?.get('price')?.value ?? '');
      console.log(formData);
      this.adminService.updateCar(this.carId, formData).subscribe((res) => {
        this.isSpinning = false;
        this.message.success("Auto modificata", { nzDuration: 5000 });
        this.router.navigateByUrl("/admin/dashboard");
        console.log(res);
      }, error => {
        this.message.error("Errore", { nzDuration: 5000 })
        console.log(error);
        this.router.navigateByUrl("/admin/dashboard");
      })
    }
  }
}
