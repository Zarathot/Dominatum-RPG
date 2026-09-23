import {Attributes} from "./Atributes";
import SpeciesData from "../Atributes/Species.json";

export type SubSpecies = { 
    SubEspecies : any;
    Modifiers_Sub_Species_Base?: Partial<Attributes>;
    Modifiers_Sub_Species?: Partial<typeof SpeciesData>;
    allowedCultures?: string[];
};

export type Species = { 
    Especies : keyof typeof SpeciesData;
    Modifiers_Specie_Base?: Partial<Attributes>;
    Modifiers_Species?: Partial<Attributes>;
};