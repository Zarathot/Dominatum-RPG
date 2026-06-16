export type Attributes = {
    Strengh : number;
    Dexterity : number;
    Constitution : number;
    Inteligence: number;
    Wisdom: number;
    Influence: number;
};


const BASE_ATRIBUTES: Attributes = {
   
    Strengh : 10,
    Dexterity : 10,
    Constitution : 10,
    Inteligence : 10,
    Wisdom : 10,
    Influence : 10
};

const User_Character: BASE_ATRIBUTES = {

    USR_CHAR_STRG: BASE_ATRIBUTES + Species_Atributes - 10 / 2;
    
};
