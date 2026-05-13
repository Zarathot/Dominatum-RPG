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

let MixedSpecies : number;

type Attributes = {
    Strengh : number;
    Dexterity : number;
    Constitution : number;
    Inteligence: number;
    Wisdom: number;
    Influence: number;
};

type SubSpecies = { 
    SubEspecies : string;
    Modifiers?: Partial<Attributes>;
    allowedCultures?: string[];
};

type Culture = { 
    Cultura : string;
    Modifiers?: Partial<Attributes>;
    allowedReligion?: string[];
};

type Religion = { 
    Religiao : string
    Modifiers?: Partial<Attributes>;
    Deuses?: string[];
};

type Deuses ={
    Deus: string;
    Modifiers: Partial<Attributes>;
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
            {SubEspecies : "Imperium", Modifiers : {Strengh:2, Dexterity:10, Constitution:6,Inteligence:-2,Wisdom:8,Influence:6}},
            {SubEspecies : "Egipscio"},
            {SubEspecies : "Costeiro"},
            {SubEspecies : "Nortenho"},
            {SubEspecies : "Superior"}
        ]
    },
    //Erkref
    {    
        Especies: "Erkref",
        SubSpecies: [
            {SubEspecies : "Alticimo"},
            {SubEspecies : "Florestal"},
            {SubEspecies : "Cavernoso"}
        ]
    },
    //UnterMann
    {
        Especies : "UnterMann",
        SubSpecies: [
            {SubEspecies: "Tesla"}
        ]
    },
    //KrunsterMann
    {
        Especies: "KrunsterMann",
        SubSpecies: [
            {SubEspecies : "Motanhoso"}
        ]
    },
    //WollMann
    {
        Especies: "WollMann",
        SubSpecies: [
            {SubEspecies : "Bestialys"}
        ]
    },
    //NeekshMann
    {
        Especies: "NeekshMann",
        SubSpecies:[
            {SubEspecies : "Pyumann"}
        ]
    },
    //Costrum
    {
        Especies: "Costrum",
        SubSpecies:[
            {SubEspecies : "Nier'Fux"}
        ]
    },
    //Avir'Humai
    {
        Especies: "Avir'Humai",
        SubSpecies:[
            {SubEspecies : "Coruja"}
        ]
    },
    //Sombrae
    {
        Especies: "Sombrae",
        SubSpecies:[
            {SubEspecies : "Espectral"}
        ]
    },
    //Ilumminae
    {
        Especies: "Ilumminae",
        SubSpecies:[
            {SubEspecies : "Angelicos"}
        ]
    },
    //Deidae
    {
        Especies: "Deidae",
        SubSpecies: [
            {SubEspecies : "Aquathus"}
        ]
    },
    //DerwallMann
    {
        Especies: "DerwallMann",
        SubSpecies: [
            {SubEspecies : "Octaivos"}
        ]
    },
    //Ertuns
    {
        Especies: "Ertuns",
        SubSpecies: [
            {SubEspecies : "Plantai"}
        ]
    },
    //DragoMann
    {
        Especies: "Dragomann",
        SubSpecies: [
            {SubEspecies : "Brand"}
        ]
    },
    //BacthuruMann
    {
        Especies: "BacthuruMann",
        SubSpecies: [
            {SubEspecies : "Dasos"}
        ]
    },
    //Konchunigen
    {
        Especies: "Konchunigen",
        SubSpecies: [
            {SubEspecies : "Tokojirami"}
        ]
    },
    //Orkayn
    {
        Especies: "Orkayn",
        SubSpecies: [
            {SubEspecies : "Gora"}
        ]
    },
    //Vampyrium
    {
        Especies: "Vampyrium",
        SubSpecies: [
            {SubEspecies : "Tundrai"}
        ]
    },
    //SkrinkyShipa
    {
        Especies: "SkrinkyShipa",
        SubSpecies: [
            {SubEspecies : "Arcana"}
        ]
    }
];

const BASE_ATRIBUTES: Attributes = {

    Strengh : 10,
    Dexterity : 10,
    Constitution : 10,
    Inteligence : 10,
    Wisdom : 10,
    Influence : 10

};
