// Caius Vinicius de Almeida Sousa
// Osvaldo Cavalcante dos Santos

import { Conta } from "./conta"; 
import {Cliente} from "./cliente"
import {Banco} from "./banco"

export class Operacao {
    private _id: number;
    private _tipo: string;
    private _valor: number;
    private _descricao: string;
    private _dataHora: Date;
    private _conta: Conta; 

    constructor(
        id: number,
        tipo: string,
        valor: number,
        descricao: string,
        dataHora: Date,
        conta: Conta 
    ) {
        this._id = id;
        this._tipo = tipo;
        this._valor = valor;
        this._descricao = descricao;
        this._dataHora = dataHora;
        this._conta = conta;
    }

    get id(): number { return this._id; }
    get tipo(): string { return this._tipo; }
    get valor(): number { return this._valor; }
    get descricao(): string { return this._descricao; }
    get dataHora(): Date { return this._dataHora; }
    get conta(): Conta { return this._conta; }
    
    set descricao(novaDesc: string) { this._descricao = novaDesc; }
}