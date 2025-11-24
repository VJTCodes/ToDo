import { Component } from '@angular/core';
import { HeaderComponent } from "../components/header/header.component";
import { HomeComponent } from "../components/home/home.component";
import { AboutComponent } from "../components/about/about.component";

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, AboutComponent],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss'
})
export class ResumeComponent {

}
