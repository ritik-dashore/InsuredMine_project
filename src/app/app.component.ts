import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(private http: HttpClient) { }
  title = 'InsuredMine';
   p: number = 1;
  charechertList: any
  ngOnInit(): void {
    this.getCharecter()
  }
  url = 'https://swapi.info/api/people'
  films: any = []
  starships: any = []
  vehicles: any = []
  birth_year: any = []
  species: any = []

  selectedFilm: string = '';
  selectedSpecies: string = '';
  selectedVehicle: string = '';
  selectedStarship: string = '';
  selectedbirth_year: string = '';
  filteredCharacters: any[] = [];

  films_data: any = []
  starships_data: any = []
  vehicles_data: any = []
  species_data: any = []
  birth_year_data: any = []
  getCharecter() {
  this.http.get<any>(this.url).subscribe((res) => {
    this.charechertList = res;

    this.charechertList.forEach((character: any) => {
      character.films_data = [];
      character.starships_data = [];
      character.vehicles_data = [];
      character.species_data = [];

      this.birth_year_data.push(character.birth_year)

      character.films.forEach((url: string) => {
        this.http.get<any>(url).subscribe(res => {
          character.films_data.push(res.title);
        });
      });

      character.starships.forEach((url: string) => {
        this.http.get<any>(url).subscribe(res => {
          character.starships_data.push(res.name);
        });
      });

      character.vehicles.forEach((url: string) => {
        this.http.get<any>(url).subscribe(res => {
          character.vehicles_data.push(res.name);
        });
      });

      character.species.forEach((url: string) => {
        this.http.get<any>(url).subscribe(res => {
          character.species_data.push(res.name);
        });
      });
    });

    this.films = [...new Set(this.charechertList.flatMap((c: any) => c.films))];
    this.starships = [...new Set(this.charechertList.flatMap((c: any) => c.starships))];
    this.vehicles = [...new Set(this.charechertList.flatMap((c: any) => c.vehicles))];
    this.species = [...new Set(this.charechertList.flatMap((c: any) => c.species))];

    this.films.forEach((url: string) => {
      this.http.get<any>(url).subscribe(res => this.films_data.push(res.title));
    });
    this.starships.forEach((url: string) => {
      this.http.get<any>(url).subscribe(res => this.starships_data.push(res.name));
    });
    this.vehicles.forEach((url: string) => {
      this.http.get<any>(url).subscribe(res => this.vehicles_data.push(res.name));
    });
    this.species.forEach((url: string) => {
      this.http.get<any>(url).subscribe(res => this.species_data.push(res.name));
    });
    
    this.birth_year_data = [...new Set(this.birth_year_data)]
    console.log("this.birth_year_data", this.birth_year_data);
    this.filteredCharacters = this.charechertList;
  });
}
  filter = false
  applyFilters() {
    this.filter = true
    this.p = 1;
    this.filteredCharacters = this.charechertList.filter((char: any) => {
      let match = true;

      if (this.selectedFilm) {
        match = match && char.films_data?.includes(this.selectedFilm);
      }

      if (this.selectedSpecies) {
        match = match && char.species_data?.includes(this.selectedSpecies);
      }

      if (this.selectedVehicle) {
        match = match && char.vehicles_data?.includes(this.selectedVehicle);
      }

      if (this.selectedStarship) {
        match = match && char.starships_data?.includes(this.selectedStarship);
      }

      if (this.selectedbirth_year) {
        match = match && char.birth_year?.includes(this.selectedbirth_year);
      }

      return match;
    });
    console.log("this.filteredCharacters", this.filteredCharacters);
    
  }
  selectUsersMode = false
  selectUsers:any = {
    birth_year: "112BBY",
    created: "2014-12-10T15:10:51.357000Z",
    edited: "2014-12-20T21:17:50.309000Z",
    eye_color: "yellow",
    films: ['https://swapi.info/api/films/1', 'https://swapi.info/api/films/2', 'https://swapi.info/api/films/3', 'https://swapi.info/api/films/4', 'https://swapi.info/api/films/5', 'https://swapi.info/api/films/6'],
    films_data: ['Attack of the Clones', 'The Phantom Menace', 'The Empire Strikes Back', 'Return of the Jedi', 'A New Hope', 'Revenge of the Sith'],
    gender: "n/a",
    hair_color: "n/a",
    height: "167",
    homeworld: "https://swapi.info/api/planets/1",
    mass: "75",
    name: "C-3PO",
    skin_color: "gold",
    species: ['https://swapi.info/api/species/2'],
    species_data: ['Droid'],
    starships: [],
    starships_data: [],
    url: "https://swapi.info/api/people/2",
    vehicles: [],
    vehicles_data: []
}
  
  userSelect(data:any){
    this.selectUsersMode = true
    this.selectUsers = data    
  }
  back(){
    this.selectUsersMode = false
  }
}
