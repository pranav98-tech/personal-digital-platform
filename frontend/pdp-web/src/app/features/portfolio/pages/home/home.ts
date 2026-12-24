
import { Component } from '@angular/core';

import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { Skills } from '../../components/skills/skills';
import { Experience } from '../../components/experience/experience';
import { Projects } from '../../components/projects/projects';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, Hero, Skills, Experience, Projects, Contact],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-skills />
      <app-experience />
      <app-projects />
      <app-contact />
    </main>
  `,
})
export class Home {}
