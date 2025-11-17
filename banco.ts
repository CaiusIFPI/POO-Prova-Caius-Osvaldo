// Caius Vinicius de Almeida Sousa
// Osvaldo Cavalcante dos Santos

import {Cliente} from "./cliente"
import {Conta} from "./conta"
import {Operacao} from "./operacao";

export class Banco {
    private _contas: Conta[] = [];
    private _clientes: Cliente[] = [];
    private _operacoes: Operacao[] = [];
    private _idClienteAtual: number = 1;
    private _idContaAtual: number = 1;

    inserirConta(conta: Conta): void {

    if (this._contas.find(c => c.numero === conta.numero)) {
        throw new Error(`Conta com número ${conta.numero} já cadastrada.`);
    }
    conta._idOperacaoAtual = this._idContaAtual++;
    this._contas.push(conta);
}
    consultarPorNumero(numero: string): Conta | undefined {
        for (let conta of this._contas) {
            if (conta.numero === numero) {
                return conta;
            }
        }
        return undefined; 
    }
    excluirConta(numero: string): void {
        let indice = this._contas.findIndex( c => c.numero == numero);

        if (indice >= 0) {
            this._contas.splice(indice,1);
        }
        else {
            console.log("Erro, não foi possível encontrar contas para excluir.")
        }
    } 
    depositar(numero: string, valor: number): void {
        const conta = this.consultarPorNumero(numero);
        if (conta) {
            const operacao = conta.depositar(valor);
            this._operacoes.unshift(operacao);
        } else {
            console.log(`Conta ${numero} não encontrada para depósito.`);
        }
    }

    sacar(numero: string, valor: number): void {
        const conta = this.consultarPorNumero(numero);
        if (conta) {
            const operacao = conta.sacar(valor);
            this._operacoes.unshift(operacao);
            if (operacao.tipo === "FALHA") {
                console.log(`Falha ao sacar R$${valor} da conta ${numero}. Limite excedido.`);
            }
        } else {
            console.log(`Conta ${numero} não encontrada para saque.`);
        }
    }

    transferir(numeroOrigem: string, numeroDestino: string, valor: number): void {
        const origem = this.consultarPorNumero(numeroOrigem);
        const destino = this.consultarPorNumero(numeroDestino);

        if (origem && destino) {
            const operacoes = origem.transferir(destino, valor);
            for (const op of operacoes) {
                this._operacoes.unshift(op);
            }
            if (operacoes.length > 0 && operacoes[0].tipo === "FALHA") {
                console.log("Transferência falhou (saldo insuficiente na origem).");
            } else if (operacoes.length > 0) {
                console.log("Transferência realizada com sucesso!");
            } 
        } else {
            console.log("Conta de origem ou destino não encontrada.");
        }
    }

    inserirCliente(cliente: Cliente): void {
        if (this._clientes.find(c => c.cpf === cliente.cpf)) {
            throw new Error(`Cliente com CPF ${cliente.cpf} já cadastrado.`);
        }

        cliente.id = this._idClienteAtual++;
        this._clientes.push(cliente);
    }
    consultarPorCpf(cpf: string): Cliente | undefined {
        for (let cliente of this._clientes) {
            if (cliente.cpf === cpf) {
                return cliente;
            }
        }   return undefined;
    }
    associarContaCliente(numeroConta: string, cpfCliente: string): void {
        const conta = this.consultarPorNumero(numeroConta);
        const cliente = this.consultarPorCpf(cpfCliente);
    
        if (conta && cliente) {
            cliente.adicionarConta(conta);
            conta.cliente = cliente;
        } else {
            throw new Error("Conta ou Cliente não encontrado(a) para associação.");
        }
    }
    listarContasCliente(cpf: string): Conta[] {
        const cliente = this.consultarPorCpf(cpf);
        if (cliente) {
            return cliente.contas;
        } else {
            console.log(`Cliente com CPF ${cpf} não encontrado.`)
            return [];
        }
    }
    totalizarSaldoCliente(cpf: string): number {
        const cliente = this.consultarPorCpf(cpf);

        if (cliente) {
            let total = 0;

        for (const conta of cliente.contas) {
            total += conta.saldo;
        }
        return total;
        } else {
            console.log("Cliente não encontrado");
            return 0;
        }
    }
    transferirParaMultiplasContas(contaOrigem: Conta, contasDestino: Conta[], valor: number): void {
    const totalNecessario = valor * contasDestino.length;
    if (contaOrigem.saldo < totalNecessario) {
        console.log("Saldo insuficiente para realizar todas as transferências.");
        return;
    }
    for (const contaDestino of contasDestino) {
        contaOrigem.transferir(contaDestino, valor);
        console.log(`Transferido R$${valor} de ${contaOrigem.numero} para ${contaDestino.numero}`);
    }
    console.log("Transferências concluídas com sucesso!");
}
    quantidadeContas(): number {
        return this._contas.length;
    }
    quantidadeClientes(): number {
        return this._clientes.length;
    }
    totalSaldoContas(): number {
        let total = 0;
        for (const conta of this._contas) {
            total += conta.saldo;
        }
        return total;
    }
    mediaSaldoContas(): number {
        const totalContas = this.quantidadeContas();
        if (totalContas === 0) {
            return 0;
        } else {
        const totalSaldo = this.totalSaldoContas();
        return totalSaldo / totalContas; }
    }
    mudarTitularidade(numero: string, cpf: string): void {
        this.associarContaCliente(numero, cpf)
        console.log(`Conta alterada`)
    }
    excluirCliente(cpf: string): void {
        const contasexcluir = this.listarContasCliente(cpf);
        for (const excluirlogo of contasexcluir) {
            this.excluirConta(excluirlogo.numero)
        }
     let indice = this._clientes.findIndex( c => c.cpf == cpf);
        if (indice >= 0) {
            this._clientes.splice(indice,1);
        }
        else {
            console.log("Erro, não foi possível encontrar clientes para excluir.")
        }
    }
    contasSemCliente(): Conta[] {
        const contasSemCliente: Conta[] = [];
        for (const conta of this._contas) {
            if (!conta.cliente) {
                contasSemCliente.push(conta);
            }
        }
        return contasSemCliente;
    }
    consultarExtratoConta(numeroConta: string): Operacao[] {
        const conta = this.consultarPorNumero(numeroConta);
        if (conta) {
            return conta.operacoes; 
        }
        console.log(`Conta ${numeroConta} não encontrada.`);
        return [];
    }
    consultarExtratoCliente(cpf: string): Operacao[] {
        const cliente = this.consultarPorCpf(cpf);
        if (!cliente) {
            console.log(`Cliente com CPF ${cpf} não encontrado.`);
            return [];
        }
        let todasOperacoes: Operacao[] = [];
        for (const conta of cliente.contas) {
            todasOperacoes.push(...conta.operacoes);
        }
        todasOperacoes.sort((a, b) => b.dataHora.getTime() - a.dataHora.getTime());
        return todasOperacoes;
    }
    consultarExtratoGeral(): Operacao[] {
        return this._operacoes;
    }
}