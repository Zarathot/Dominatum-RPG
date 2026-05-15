//  Species Area: That's values can be used after for defination of type creature the player is.
//  Species and SubSpecies can be mixed with other's.
//  When the player used that's caracterist: they need roll a d100.
//  the Higher's number it's the domain species, the lass number it's the ressecive specie (how's be the "more week gene").
//  The last gene will define what and which characterist of that's specie they got.
//  The only excepition is: "Wollmann" will got the recessive specie for the humanoid form. 
//  And the "Skrinshippa" don't has a ressesive specie (they can turn in this species at beginne).
//  When a player create a Character: they can choise witch city and kindom they come (Will depend of they BG)
//  Some Kindoms and Land's can become be characterist of culture then character and can give Buff or Nerff on they.
//  Like: A Human Egipcious can go to north. But they will got a D6 less then Stamina and a d4 less in Dex.

import {Attributes} from "./Atributes";

type SubSpecies = { 
    SubEspecies : string;
    Modifiers?: Partial<Attributes>;
    allowedCultures?: string[];
};

type Species = { 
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
<<<<<<< HEAD
            {SubEspecies : "Águia", Modifiers : {Strengh: 8, Dexterity: 2, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Coruja", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Harpia", Modifiers : {Strengh: 10, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 4, Influence: 6}},
            {SubEspecies : "Corvo", Modifiers : {Strengh: 4, Dexterity: 10, Constitution: 6, Inteligence: 10, Wisdom: 8, Influence: 2}}
=======
            {SubEspecies : "Águia", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "Coruja", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "Harpia", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "Corvo", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
>>>>>>> 66dcdb4a6b2a62a02243e7023d7f03016ff14b25
        ]
    },
    //Sombrae
    {
        Especies: "Sombrae",
        SubSpecies:[
<<<<<<< HEAD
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
            
=======
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
>>>>>>> 66dcdb4a6b2a62a02243e7023d7f03016ff14b25
        ]
    },
    //Ilumminae
    {
        Especies: "Ilumminae",
        SubSpecies:[
<<<<<<< HEAD
            {SubEspecies : "Angelicos", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Exsocthus", Modifiers : {Strengh: 6, Dexterity: 8, Constitution: 2, Inteligence: 2, Wisdom: 4, Influence: 0}},
            {SubEspecies : "Luminais", Modifiers : {Strengh: 4, Dexterity: 8, Constitution: 6, Inteligence: 8, Wisdom: 6, Influence: 8}},
            {SubEspecies : "Guardurys", Modifiers : {Strengh: 8, Dexterity: 4, Constitution: 10, Inteligence: 6, Wisdom: 8, Influence: 8}},
            {SubEspecies : "Caido", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 2, Wisdom: 8, Influence: 8}},
=======
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
>>>>>>> 66dcdb4a6b2a62a02243e7023d7f03016ff14b25
        ]
    },
    //Deidae
    {
        Especies: "Deidae",
        SubSpecies: [
<<<<<<< HEAD
            {SubEspecies : "Fierthus", Modifiers : {Strengh: 6, Dexterity: 6, Constitution: 2, Inteligence: 8, Wisdom: 6, Influence: 2}},
            {SubEspecies : "Aquathus", Modifiers : {Strengh: 2, Dexterity: 6, Constitution: 2, Inteligence: 6, Wisdom: 8, Influence: 6}},
            {SubEspecies : "Rokthus", Modifiers : {Strengh: 10, Dexterity: 2, Constitution: 8, Inteligence: 2, Wisdom: 2, Influence: 6}},
            {SubEspecies : "Earthus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 0, Inteligence: 8, Wisdom: 8, Influence: 4}},
            {SubEspecies : "Tempesthus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 4, Inteligence: 8, Wisdom: 4, Influence: 0}},
            {SubEspecies : "Lumithus", Modifiers : {Strengh: 4, Dexterity: 6, Constitution: 6, Inteligence: 4, Wisdom: 2, Influence: 8}},
            {SubEspecies : "Trevothus", Modifiers : {Strengh: 8, Dexterity: 6, Constitution: 8, Inteligence: 6, Wisdom: 0, Influence: 2}}
=======
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
>>>>>>> 66dcdb4a6b2a62a02243e7023d7f03016ff14b25
        ]
    },
    //DerwallMann
    {
        Especies: "DerwallMann",
        SubSpecies: [
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    },
    //Ertuns
    {
        Especies: "Ertuns",
        SubSpecies: [
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    },
    //DragoMann
    {
        Especies: "Dragomann",
        SubSpecies: [
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            
        ]
    },
    //BacthuruMann
    {
        Especies: "BacthuruMann",
        SubSpecies: [
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
            {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    },
    //Konchunigen
    {
        Especies: "Konchunigen",
        SubSpecies: [
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    },
    //Orkayn
    {
        Especies: "Orkayn",
        SubSpecies: [
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    },
    //Vampyrium
    {
        Especies: "Vampyrium",
        SubSpecies: [
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
        ]
    },
    //SkrinkyShipa
    {
        Especies: "SkrinkyShipa",
        SubSpecies: [
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }},
             {SubEspecies : "", Modifiers : {Strengh: , Dexterity: , Constitution: , Inteligence: , Wisdom: , Influence: }}
        ]
    }
];
