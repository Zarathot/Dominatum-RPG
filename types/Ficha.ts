import {Attributes} from "./Atributes";
import SpeciesData from "../Atributes/Species.json";

console.log(SpeciesData);

type Species = keyof typeof SpeciesData;
type SubSpecies = keyof typeof SpeciesData[Species];

type Ficha = {
    Name: string;
    LV: number;
    Race: Species;
    SubRace: SubSpecies;
    Atributes:Attributes;
    Player_Atributes: number;
};