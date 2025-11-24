import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/header/header.component";
import { Firestore,collection, collectionData  } from '@angular/fire/firestore';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { ResumeComponent } from "./resume/resume.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, ResumeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
  
})
export class AppComponent {
  title = 'ToDo';
  // firestore: Firestore = inject(Firestore);
  //  items$: Observable<any[]> | undefined;

   constructor(){
  //   const acollection = collection(this.firestore,'items');
  //   this.items$ = collectionData(acollection);
    }
}
