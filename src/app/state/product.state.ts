export enum DataStateEnum { 
    LOADING,  
    LOADED,   
    ERROR    } 
export interface AppDataState<T> {  
    dataState: DataStateEnum; // Indique l'état actuel des données (chargement, chargé ou 
    data?: T;                 // Contient les données si elles sont disponibles (optionnel) 
    errorMessage?: string;    // Message d'erreur si une erreur s'est produite (optionnel) 
} 