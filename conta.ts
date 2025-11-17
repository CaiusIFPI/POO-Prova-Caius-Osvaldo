// Caius Vinicius de Almeida Sousa
// Osvaldo Cavalcante dos Santos

import {Cliente} from "./cliente"
import {Operacao} from "./operacao";

export class Conta {
    private _numero: string;
    private _saldo: number;
    private _operacao: Operacao [] = [];
    private _limite: number = 250;
    private _idOperacaoAtual: number = 1;

    constructor(numero: string, saldoInicial: number, limite: number,) {
        this._numero = numero;
        this._saldo = saldoInicial;
        this._limite = limite;
    }

    depositar(valor: number): Operacao {
        if (valor <= 0) {
            throw new Error("O valor do depósito deve ser positivo.");
        }
        this._saldo += valor;
        return this._criarOperacao("CRÉDITO", valor, `Depósito de R$${valor} realizado.`);
    }

    sacar(valor: number): Operacao {
        if (valor <= 0) {
            throw new Error("O valor do saque deve ser positivo.");
        }
        const saldoAposSaque = this._saldo - valor;
        if (saldoAposSaque >= (this._limite * -1)) { 
            this._saldo -= valor;
            return this._criarOperacao("DÉBITO", valor, `Saque de R$${valor} efetuado.`);
        } else {
            const descricao = `TENTATIVA de saque de R$${valor} RECUSADA. Saldo ficaria abaixo do limite (-R$${this._limite}).`;
            return this._criarOperacao("FALHA", valor, descricao);
        } 
    }

    transferir(contaDestino: Conta, valor: number): Operacao[] {
        if (valor <= 0) {
            throw new Error("O valor da transferência deve ser positivo.");
        }
        const opSaida = this.sacar(valor);

        if (opSaida.tipo === "DÉBITO") {

            const opEntrada = contaDestino.depositar(valor);

            opSaida.descricao = `Transferência para conta ${contaDestino.numero}`;
            opEntrada.descricao = `Transferência recebida de conta ${this.numero}`;

            return [opSaida, opEntrada];
        } else {
            return [opSaida];
        }
    }
    get saldo(): number {
        return this._saldo;
    }

    get numero(): string {
        return this._numero;
    }
    get cliente(): Cliente {
        return this.cliente;
    }
    get limite(): number {
        return this._limite;
    }
    get operacoes(): Operacao[] {
        return this._operacao; 
    }
    set cliente(umCliente: Cliente) {
        if (umCliente) {
            this.cliente = umCliente; 
        }
    }

    private _criarOperacao(tipo: string, valor: number, descricao: string): Operacao {
        const idAtual = this._idOperacaoAtual++; 

        const novaOperacao = new Operacao(
            idAtual,
            tipo,
            valor,
            descricao,
            new Date(),
            this
        );
        this._operacao.unshift(novaOperacao); 
        
        return novaOperacao;
    }
}
