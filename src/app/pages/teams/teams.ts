import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './teams.html'
})
export class TeamComponent {
  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Alex Morgan',
      role: 'Creative Director',
      image: 'assets/images/Alex.png'
    },
    {
      id: 2,
      name: 'Nina Parker',
      role: 'Art Director',
      image: 'assets/images/Nina.png'
    },
    {
      id: 3,
      name: 'James Carter',
      role: '3D Lead',
      image: 'assets/images/James.png'
    },
    {
      id: 4,
      name: 'Olivia Bennett',
      role: 'Producer',
      image: 'assets/images/Olivia.png'
    },
    {
      id: 5,
      name: 'Liam Anderson',
      role: 'Animator',
      image: 'assets/images/Liam.png'
    },
    {
      id: 6,
      name: 'Emma Collins',
      role: 'Character Artist',
      image: 'assets/images/Liam.png'
    },
    {
      id: 7,
      name: 'Noah Williams',
      role: 'Motion Designer',
      image: 'assets/images/Noah.png'
    },
    {
      id: 8,
      name: 'Sophia Turner',
      role: 'Story Artist',
      image: 'assets/images/Sophia.png'
    }
  ];
}