import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ContactsService } from 'src/app/services/contacts.service';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
@Component({
  selector: 'app-contactform',
  templateUrl: './contactform.component.html',
  styleUrls: ['./contactform.component.css'],
})
export class ContactformComponent implements OnInit {
  formData: FormGroup;

  @Input()
  program: ProgramDTO;

  @Output()
  messageSent = new EventEmitter();

  constructor(
    private builder: FormBuilder,
    private contactsService: ContactsService
  ) {}

  ngOnInit(): void {
    this.formData = this.builder.group({
      fname: new FormControl('', [Validators.required]),
      email: new FormControl('', [
        Validators.compose([Validators.required, Validators.email]),
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern('^(?:(?:\\+|00)33|0)\\s*[1-9](?:[\\s.-]*\\d{2}){4}$'),
      ]),
      loc: new FormControl('', [Validators.required]),
      comment: new FormControl('', [Validators.required]),
      // newsletter: new FormControl('')
    });
  }

  postMessage(values) {
    if (!this.formData.valid) return;

    this.contactsService.postContact({
      name: values["fname"],
      email: values["email"],
      phone: values["phone"],
      comment: values["comment"],
      location: values["loc"],
      program: this.program?.id,
      source: '4'
    }).subscribe(
      () => {
        this.messageSent.emit();
      },
      (error) => {
        console.warn(error.responseText);
        console.log({ error });
      }
    );
  }
}
