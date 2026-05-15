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

import {Attributes} from "./Atributes";

export type SubSpecies = { 
    SubEspecies : string;
    Modifiers?: Partial<Attributes>;
    allowedCultures?: string[];
};

export type Species = { 
    Especies : string;
    SubSpecies?: SubSpecies[];
    Modifiers?: Partial<Attributes>;
};

const species: Species[] = [
    // Humanos
    {
        Especies: "Humano",
        SubSpecies: [
            {SubEspecies : "Imperium", Modifiers : {Strengh: 2, Dexterity: 10, Constitution: 6,Inteligence: -2, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Egipscio", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 4, Inteligence: 10, Wisdom: -2, Influence: 4}},
            {SubEspecies : "Costeiro", Modifiers : {Strengh: 4, Dexterity: 10, Constitution: 8, Inteligence: 0, Wisdom: 6, Influence: 2}},
            {SubEspecies : "Nortenho", Modifiers : {Strengh: 10, Dexterity: 4, Constitution: 6, Inteligence: 0, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Superior", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 2, Inteligence: 10, Wisdom: 8, Influence: 0}}
        ]
    },
    //Erkref
    {    
        Especies: "Erkref",
        SubSpecies: [
            {SubEspecies : "Alticimo", Modifiers : {Strengh: 6, Dexterity: 2, Constitution: 4, Inteligence: 0, Wisdom: 0, Influence: 10}},
            {SubEspecies : "Florestal", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: -2, Inteligence: 4, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Cavernoso", Modifiers : {Strengh: 10, Dexterity: 2, Constitution: 4, Inteligence: 6, Wisdom: 2, Influence: 0}}
        ]
    },
    //UnterMann
    {
        Especies : "UnterMann",
        SubSpecies: [
            {SubEspecies: "Steam", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 8, Inteligence: 10, Wisdom: 6, Influence: 4}},
            {SubEspecies: "Hextec", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 8, Inteligence: 10, Wisdom: 2, Influence: 10}},
            {SubEspecies: "Tesla", Modifiers : {Strengh: 0, Dexterity: 6, Constitution: 8, Inteligence: 8, Wisdom: 10, Influence: 8}},
            {SubEspecies: "Nuclear", Modifiers : {Strengh: 10, Dexterity: 2, Constitution: 10, Inteligence: 8, Wisdom: 6, Influence: 4}},
            {SubEspecies: "Solar", Modifiers : {Strengh: 4, Dexterity: 10, Constitution: 0, Inteligence: 10, Wisdom: 8, Influence: 8}},
            {SubEspecies: "Vulcan", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 10, Inteligence: 8, Wisdom: 6, Influence: 6}}
        ]
    },
    //KrunsterMann
    {
        Especies: "KrunsterMann",
        SubSpecies: [
            {SubEspecies : "Motanhoso", Modifiers : {Strengh: 10, Dexterity: 8, Constitution: 10, Inteligence: 6, Wisdom: 8, Influence: 8 }},
            {SubEspecies : "Pantanes", Modifiers : {Strengh: 8, Dexterity: 8, Constitution: 8, Inteligence: 8, Wisdom: 8, Influence: 10 }},
            {SubEspecies : "Maritmo", Modifiers : {Strengh: 10, Dexterity: 8, Constitution: 10, Inteligence: 8, Wisdom: 8, Influence: 6 }},
            {SubEspecies : "Serpentai", Modifiers : {Strengh: 6, Dexterity: 12, Constitution: 2, Inteligence: 0, Wisdom: 4, Influence: -2 }},
        ]
    },
    //WollMann
    {
        Especies: "WollMann",
        SubSpecies: [
            {SubEspecies : "Bestialys", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Agilitys", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 8, Inteligence: 8, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Erghtipyos", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 8, Inteligence: 8, Wisdom: 2, Influence: 10}},
            {SubEspecies : "Mares", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 8, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Florectus", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 8, Inteligence: 2, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Superium", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 6, Inteligence: 4, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Puro", Modifiers : {Strengh: 6, Dexterity: 0, Constitution: 4, Inteligence: 8, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Cidadenho", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 4, Inteligence: 8, Wisdom: 8, Influence: 8}}
        ]
    },
    //NeekshMann
    {
        Especies: "NeekshMann",
        SubSpecies:[
            {SubEspecies : "Leopar", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 4, Inteligence: 6, Wisdom: 8, Influence: 10}},
            {SubEspecies : "Pyuman", Modifiers : {Strengh: 10, Dexterity: 6, Constitution: 10, Inteligence: 6, Wisdom: 6, Influence: 4}},
            {SubEspecies : "Tigrux", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: -2, Wisdom: 4, Influence: 6}}
        ]
    },
    //Costrum
    {
        Especies: "Costrum",
        SubSpecies:[
            {SubEspecies : "Marchtum'Mertalum", Modifiers : {Strengh: 12, Dexterity: 0, Constitution: 10, Inteligence: 0, Wisdom: 2, Influence: 6}},
            {SubEspecies : "Marchtum'Rochus", Modifiers : {Strengh: 10, Dexterity: 0, Constitution: 8, Inteligence: 6, Wisdom: 6, Influence: 0}},
            {SubEspecies : "Marchtum'FolkenFlash", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 4, Inteligence: 8, Wisdom: 8, Influence: 0}},
            {SubEspecies : "Marchtum'Carnai", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 8, Influence: -4}},
            {SubEspecies : "Marchtum'IntraCarnai", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 0, Inteligence: 4, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Marchtum'Runus", Modifiers : {Strengh: -2, Dexterity: 8, Constitution: -2, Inteligence: 10, Wisdom: 10, Influence: 6}},
            {SubEspecies : "Nier'Rochus", Modifiers : {Strengh: 12, Dexterity: 0, Constitution: 10, Inteligence: 6, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Nier'Fux", Modifiers : {Strengh: 12, Dexterity: 10, Constitution: 8, Inteligence: 4, Wisdom: 4, Influence: 2}},
            {SubEspecies : "Nier'CarnaiLix", Modifiers : {Strengh: 10, Dexterity: 12, Constitution: 8, Inteligence: 22, Wisdom: 6, Influence: 2}},
            {SubEspecies : "Nier'AquaLix", Modifiers : {Strengh: 8, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 4, Influence: 6}},
            {SubEspecies : "Nier'Runus", Modifiers : {Strengh: -2, Dexterity: 12, Constitution: -2, Inteligence: 12, Wisdom: 12, Influence: 8}},
            {SubEspecies : "Nier'Tierpus", Modifiers : {Strengh: 10, Dexterity: 10, Constitution: -4, Inteligence: 10, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Nier'EirFux", Modifiers : {Strengh: 12, Dexterity: 10, Constitution: -4, Inteligence: 8, Wisdom: 10, Influence: 4}},
            {SubEspecies : "Nier'Purifax", Modifiers : {Strengh: 12, Dexterity: 8, Constitution: 2, Inteligence: 6, Wisdom: 8, Influence: 4}}
        ]
    },
    //Avir'Humai
    {
        Especies: "Avir'Humai",
        SubSpecies:[

            {SubEspecies : "Águia", Modifiers : {Strengh: 8, Dexterity: 2, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Coruja", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Harpia", Modifiers : {Strengh: 10, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 4, Influence: 6}},
            {SubEspecies : "Corvo", Modifiers : {Strengh: 4, Dexterity: 10, Constitution: 6, Inteligence: 10, Wisdom: 8, Influence: 2}}

        ]
    },
    //Sombrae
    {
        Especies: "Sombrae",
        SubSpecies:[

            {SubEspecies : "Infamous Prergaythus", Modifiers : {Strengh: 4, Dexterity: 0, Constitution: 10, Inteligence: 10, Wisdom: 10, Influence: 8}},
            {SubEspecies : "Infamous Gulaivos", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 10, Inteligence: 4, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Infamous Inverghus", Modifiers : {Strengh: 2, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 10}},
            {SubEspecies : "Infamous Orgaithus", Modifiers : {Strengh: 8, Dexterity: 8, Constitution: 8, Inteligence: 4, Wisdom: 4, Influence: 8}},
            {SubEspecies : "Infamous Garnarthus", Modifiers : {Strengh: 6, Dexterity: 10, Constitution: 6, Inteligence: 4, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Infamous Luxus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 8, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Infamous Irai", Modifiers : {Strengh: 10, Dexterity: 10, Constitution: 6, Inteligence: 4, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Acendido", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Espectral", Modifiers : {Strengh: 10, Dexterity: 8, Constitution: 0, Inteligence: 10, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Abismal", Modifiers : {Strengh: 12, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 4, Influence: 4}},
            
        ]
    },
    //Ilumminae
    {
        Especies: "Ilumminae",
        SubSpecies:[

            {SubEspecies : "Angelicos", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Exsocthus", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 2, Inteligence: 2, Wisdom: 4, Influence: 0}},
            {SubEspecies : "Luminais", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Guardurys", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 10, Inteligence: 6, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Caido", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 2, Wisdom: 8, Influence: 8}},
        ]
    },
    //Deidae
    {
        Especies: "Deidae",
        SubSpecies: [

            {SubEspecies : "Fierthus", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 2, Inteligence: 8, Wisdom: 6, Influence: 2}},
            {SubEspecies : "Aquathus", Modifiers : {Strengh: 2, Dexterity: 6, Constitution: 2, Inteligence: 6, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Rokthus", Modifiers : {Strengh: 10, Dexterity: 2, Constitution: 8, Inteligence: 2, Wisdom: 2, Influence: 6}},
            {SubEspecies : "Earthus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 0, Inteligence: 8, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Tempesthus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 4, Inteligence: 8, Wisdom: 4, Influence: 0}},
            {SubEspecies : "Lumithus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 6, Inteligence: 4, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Trevothus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 0, Influence: 2}}
        ]
    },
    //DerwallMann
    {
        Especies: "DerwallMann",
        SubSpecies: [
            {SubEspecies : "Octavios", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 6, Inteligence: 8, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Tuberus Brachios", Modifiers : {Strengh: 10, Dexterity: 1, Constitution: 8, Inteligence: 6, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Tuberus Tigros", Modifiers : {Strengh: 8, Dexterity: 5, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 4}},
            {SubEspecies : "Tuberus Marchos", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 6, Inteligence: 10, Wisdom: 4, Influence: 6}},
            {SubEspecies : "Tuberus Blachios", Modifiers : {Strengh: 4, Dexterity: 2, Constitution: 10, Inteligence: 8, Wisdom: 6, Influence: 10}},
            {SubEspecies : "Lamprus", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 4, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Aquavivai", Modifiers : {Strengh: 8, Dexterity: 10, Constitution: 2, Inteligence: 6, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Cruthus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 10, Inteligence: 6, Wisdom: 6, Influence: 4}},
            {SubEspecies : "Pirainthus", Modifiers : {Strengh: 6, Dexterity: 10, Constitution: 4, Inteligence: 8, Wisdom: 4, Influence: 8}},
            {SubEspecies : "Pirarunthus", Modifiers : {Strengh: 10, Dexterity: 8, Constitution: 8, Inteligence: 4, Wisdom: 8, Influence: 2}}
        ]
    },
    //Ertuns
    {
        Especies: "Ertuns",
        SubSpecies: [
            {SubEspecies : "Florestai", Modifiers : {Strengh: 12, Dexterity: 8, Constitution: 8, Inteligence: 10, Wisdom: 6, Influence: 18}},
            {SubEspecies : "Montai", Modifiers : {Strengh: 14, Dexterity: 6, Constitution: 12, Inteligence: 8, Wisdom: 4, Influence: 16}},
            {SubEspecies : "Desertai", Modifiers : {Strengh: 8, Dexterity: 16, Constitution: 6, Inteligence: 12, Wisdom: 18, Influence: 8}},
            {SubEspecies : "Plantai", Modifiers : {Strengh: 6, Dexterity: 12, Constitution: 6, Inteligence: 10, Wisdom: 12, Influence: 14}}
        ]
    },
    //DragoMann
    {
        Especies: "Dragomann",
        SubSpecies: [
            {SubEspecies : "Afgrund", Modifiers : {Strengh: 10, Dexterity: 10, Constitution: 10, Inteligence: 10, Wisdom: 10, Influence: 10}},
            {SubEspecies : "Brand", Modifiers : {Strengh: 14, Dexterity: 6, Constitution: 14, Inteligence: 4, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Vamer", Modifiers : {Strengh: 8, Dexterity: 12, Constitution: 4, Inteligence: 6, Wisdom: 8, Influence: 12}},
            {SubEspecies : "Flammer", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 6, Inteligence: 14, Wisdom: 14, Influence: 4}},
            {SubEspecies : "Hav", Modifiers : {Strengh: 10, Dexterity: 14, Constitution: 10, Inteligence: 8, Wisdom: 6, Influence: 2}},
            {SubEspecies : "Flod", Modifiers : {Strengh: 6, Dexterity: 14, Constitution: 6, Inteligence: 6, Wisdom: 4, Influence: 14}},
            {SubEspecies : "Chaiselong", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 8, Inteligence: 12, Wisdom: 12, Influence: 8}},
            {SubEspecies : "Bjerg", Modifiers : {Strengh: 16, Dexterity: 6, Constitution: 10, Inteligence: 6, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Almindelig", Modifiers : {Strengh: 8, Dexterity: 14, Constitution: 6, Inteligence: 4, Wisdom: 4, Influence: 14}},
            {SubEspecies : "Spids", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 4, Inteligence: 16, Wisdom: 14, Influence: 4}},
            {SubEspecies : "Vandtud", Modifiers : {Strengh: 16, Dexterity: 8, Constitution: 14, Inteligence: 4, Wisdom: 2, Influence: 6}},
            {SubEspecies : "Vind", Modifiers : {Strengh: 8, Dexterity: 16, Constitution: 8, Inteligence: 6, Wisdom: 2, Influence: 10}},
            {SubEspecies : "Kuling", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 4, Inteligence: 14, Wisdom: 16, Influence: 6}},
            {SubEspecies : "Storm", Modifiers : {Strengh: 18, Dexterity: 14, Constitution: 8, Inteligence: 4, Wisdom: 2, Influence: 4}},
            {SubEspecies : "Lyn", Modifiers : {Strengh: 6, Dexterity: 18, Constitution: 4, Inteligence: 6, Wisdom: 6, Influence: 10}},
            {SubEspecies : "Stråle", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 4, Inteligence: 18, Wisdom: 16, Influence: 4}},
            {SubEspecies : "Guddommelig", Modifiers : {Strengh: 18, Dexterity: 6, Constitution: 16, Inteligence: 2, Wisdom: 2, Influence: 6}},
            {SubEspecies : "Daggry", Modifiers : {Strengh: 8, Dexterity: 18, Constitution: 6, Inteligence: 2, Wisdom: 0, Influence: 16}},
            {SubEspecies : "Fredsstifter", Modifiers : {Strengh: 2, Dexterity: 4, Constitution: 2, Inteligence: 18, Wisdom: 18, Influence: 6}},
            {SubEspecies : "Fortryder", Modifiers : {Strengh: 16, Dexterity: 8, Constitution: 16, Inteligence: 6, Wisdom: 4, Influence: 0}},
            {SubEspecies : "Skygger", Modifiers : {Strengh: 8, Dexterity: 18, Constitution: 6, Inteligence: 4, Wisdom: 4, Influence: 10}},
            {SubEspecies : "Mørk", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 0, Inteligence: 16, Wisdom: 18, Influence: 6}},
            
        ]
    },
    //BacthuruMann
    {
        Especies: "BäcthuruMann",
        SubSpecies: [
            {SubEspecies : "Vounó", Modifiers : {Strengh: 16, Dexterity: 8, Constitution: 8, Inteligence: 6, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Pediáda", Modifiers : {Strengh: 8, Dexterity: 18, Constitution: 6, Inteligence: 6, Wisdom: 6, Influence: 6}},
            {SubEspecies : "Dásos", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 0, Inteligence: 18, Wisdom: 16, Influence: 4}}
        ]
    },
    //Konchunigen
    {
        Especies: "Konchūningen",
        SubSpecies: [
             {SubEspecies : "Tokojirami", Modifiers : {Strengh: 8, Dexterity: 8, Constitution: 4, Inteligence: 6, Wisdom: 6, Influence: -2}},
             {SubEspecies : "Kabutomushi", Modifiers : {Strengh: 8, Dexterity: 2, Constitution: 6, Inteligence: 4, Wisdom: 4, Influence: 2}},
             {SubEspecies : "Supaidā", Modifiers : {Strengh: 2, Dexterity: 4, Constitution: 2, Inteligence: 8, Wisdom: 6, Influence: 6}},
             {SubEspecies : "Kamakiri", Modifiers : {Strengh: 6, Dexterity: 8, Constitution:6 , Inteligence: 4, Wisdom: 4, Influence: 10}}
        ]
    },
    //Orkayn
    {
        Especies: "Orkayn",
        SubSpecies: [
             {SubEspecies : "Gora", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 6, Inteligence: 4, Wisdom: 0, Influence: 4}},
             {SubEspecies : "Prostoy", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 4, Inteligence: 2, Wisdom: 2, Influence: 6}},
             {SubEspecies : "Les", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 2, Inteligence: 0, Wisdom: 6, Influence: 2}},
             {SubEspecies : "More", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 4, Inteligence: 6, Wisdom: 4, Influence: 4}}
        ]
    },
    //Vampyrium
    {
        Especies: "Vampyrium",
        SubSpecies: [
             {SubEspecies : "Egiptus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 0}},
             {SubEspecies : "Tundrai", Modifiers : {Strengh: 10, Dexterity: 8, Constitution: 10, Inteligence: 6, Wisdom: 10, Influence: 4}},
             {SubEspecies : "Efolus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 8, Inteligence: 2, Wisdom: 4, Influence: 6}}
        ]
    },
    //SkrinkyShipa
    {
        Especies: "SkrinkyShipa",
        SubSpecies: [
             {SubEspecies : "Arcana", Modifiers : {Strengh: 4, Dexterity: 2, Constitution: 8, Inteligence: 6, Wisdom: 6, Influence: 0}},
             {SubEspecies : "Saguinai", Modifiers : {Strengh: 6, Dexterity: 4, Constitution: 10, Inteligence: 4, Wisdom: 4, Influence: 0}},
             {SubEspecies : "Infamus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 4, Wisdom: 2, Influence: 0}}
        ]
    }
];
