// Caius Vinicius de Almeida Sousa
// Osvaldo Cavalcante dos Santos

import {Conta} from "./conta";

export class Cliente {
    private _id!: number;
    private _nome: string;
    private _cpf: string;
    private _dataNascimento: Date;
    private _contas: Conta[] = [];

    constructor(nome: string, cpf: string, dataNascimento: Date) {
        this._nome = nome;
        this._cpf = cpf;
        this._dataNascimento = dataNascimento;
    }

    get id(): number { return this._id; }
    get nome(): string { return this._nome; }
    get cpf(): string { return this._cpf; }
    get dataNascimento(): Date { return this._dataNascimento; }
    get contas(): Conta[] { return this._contas; }

    set id(id: number) { this._id = id; }
    
    adicionarConta(conta: Conta): void {
        this._contas.push(conta);
    }
}