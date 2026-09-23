//  Species Area: That's values can be used after for defination of type creature the player is.
//  Species and SubSpecies can be mixed with other's.
//  When the player used that's caracterist: they need roll a d100.
//  And the "Skrinshippa" don't has a ressesive specie (they can turn in this species at beginne).
//  The last gene will define what and which characterist of that's specie they got.
//  When a player create a Character: they can choise witch city and kindom they come (Will depend of they BG)
//  the Higher's number it's the domain species, the lass number it's the ressecive specie (how's be the "more week gene").
//  The only excepition is: "Wollmann" will got the recessive specie for the humanoid form. 
//  Some Kindoms and Land's can become be characterist of culture then character and can give Buff or Nerff on they.
//  Like: A Human Egipcious can go to north. But they will got a D6 less then Stamina and a d4 less in Dex.
//  all species and sub-species information was moved to the file: Atributes/Species.json.

import {Attributes} from "./Atributes";
import SpeciesData from "../Atributes/Species.json";

export type SubSpecies = { 
    SubEspecies : string;
    Modifiers_Sub_Species_Base?: Partial<Attributes>;
    Modifiers_Sub_Species?: Partial<typeof SpeciesData>;
    allowedCultures?: string[];
};

export type Species = { 
    Especies : string;
    Modifiers_Specie_Base?: Partial<Attributes>;
    Modifiers_Species?: Partial<typeof SpeciesData>;
};

console.log(Species.toString("humano"));