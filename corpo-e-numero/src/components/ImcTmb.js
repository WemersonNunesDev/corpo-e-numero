export default class ImcTmb {
    constructor(genero, idade, peso, altura, qtdAtivFisica) {
        this.genero = genero;
        this.idade = Number(idade);
        this.peso = parseFloat(peso);
        this.altura = parseFloat(altura);
        this.qtdAtivFisica = Number(qtdAtivFisica);
    }

    info() {
        return {
            peso: this.peso,
            treino: this.qtdAtivFisica,
        }
    }

    calImc() {
        if (!this.peso || !this.altura) return null;
        const alt = this.altura / 100;
        const result = this.peso / (alt * alt);
        return result.toFixed(2);
    }

    msgImc() {
        const imc = this.calImc();
        const faixas = [
            {limite: 18.5, status: 'subpeso'},
            {limite: 24.9, status: 'normal'},
            {limite: 29.9, status: 'sobpeso'},
            { limite: 34.9, status:'obesidade grau 1°'},
            { limite: 39.9, status:'obesidade grau 2°'},
            { limite: Infinity, status:'obesidade grau 3°'},
        ];

        const {status} = faixas.find(faixa => imc <= faixa.limite);

        return `IMC.${imc} -- ${status}`
    }

    calTmb() {
        var a, b, c, d;

        if (this.genero === 'H') {
            a = 88.362;
            b = 13.397;
            c = 4.799;
            d = 5.677;
        } else {
            a = 655.1;
            b = 9.563;
            c = 1.850;
            d = 4.676;
        }

        const formula = a + (b * this.peso) + (c * this.altura) - (d * this.idade);

        const faixas = [
            {limite: 0, num: 1.2},
            {limite: 3, num: 1.375},
            {limite: 5, num: 1.55},
            {limite: 7, num: 1.725},
            {limite: Infinity, num: 1.9},
        ]

        const {num} = faixas.find(faixa => this.qtdAtivFisica <= faixa.limite);
        const result = formula * num;

        return `${result.toFixed(0)}`
    }

    relatorio() {
        const imc = this.calImc()
        if (!imc) return null;

        const volume = (24.9 * 100) / imc;
        const diferencaKg = (this.peso * volume) / 100
        const result = this.peso - diferencaKg

        return {
            difere: `${diferencaKg.toFixed(2)} kg`,
            res: `${result.toFixed(2)} kg`
        }
    }
}