import{ Species } from "./Species"; 

type Religion = { 
    Religiao : string
    Modifiers?: Partial<Attributes>;
    Deuses?: string[];
};

type Deuses ={
    Deus: string;
    Modifiers: Partial<Attributes>;
};
