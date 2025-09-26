'use client'
import { useState } from "react";
import ImcTmb from "./ImcTmb";

export default function FormCal() {
    const [genero, setGenero] = useState('');
    const [idade, setIdade] = useState('');
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [qtdAtiFis, setQtdAtiFis] = useState('');
    const [result, setResult] = useState(null);
    const [taxaMb, setTaxaMb] = useState(null);
    const [relatorio, setRelatorio] = useState(null);
    const [info, setInfo] = useState('')

    const handleSubmit = e => {
        e.preventDefault();

        if (genero && idade && peso && altura && qtdAtiFis) {
            const cal = new ImcTmb(genero, idade, peso, altura, qtdAtiFis)
            setResult(cal.msgImc());
            setTaxaMb(cal.calTmb());
            setRelatorio(cal.relatorio());
            setInfo(cal.info());

            setGenero('');
            setIdade('');
            setPeso('');
            setAltura('');
            setQtdAtiFis('');
        }
    }

    return(
        <div className="mt-8">
            <form
                onSubmit={handleSubmit}
            >
                <section className="">
                    <h3 className="font-bold">Genero</h3>
                    <p className="text-sm">Precisamos saber seu genero para calcular sua taxa metabolica basal.</p>
                    <div className="flex gap-8">
                        <div className="flex gap-2">
                            <input 
                                type="radio"
                                id="H"
                                value="H"
                                checked={genero === 'H'}
                                onChange={e => setGenero(e.target.value)}
                            />
                            <label className="font-medium" >Homem</label>
                        </div>
                        <div className="flex gap-2">
                            <input 
                                type="radio"
                                id="M"
                                value="M"
                                checked={genero === 'M'}
                                onChange={e => setGenero(e.target.value)}
                            />
                            <label className="font-medium" >Mulher</label>
                        </div>
                    </div>
                </section>

                <section className="mt-4 border border-gray-400 rounded">
                    <div className="py-2 px-4">
                        <label className="font-bold block">Idade</label>
                        <input 
                            type="text" 
                            placeholder="32 anos"
                            value={idade}
                            onChange={e => setIdade(e.target.value)}
                            className="focus:outline-none"
                        />
                    </div>

                    <div className="py-2 px-4 border-t border-b border-gray-400">
                        <label className="font-bold block">Peso</label>
                        <input 
                        type="text"
                        value={peso}
                        onChange={e => setPeso(e.target.value)}
                        placeholder="88 kg" className="focus:outline-none"/>
                    </div>

                    <div className="py-2 px-4 border-b border-gray-400">
                        <label className="font-bold block">Altura</label>
                        <input 
                        type="text"
                        value={altura}
                        onChange={e => setAltura(e.target.value)}
                        placeholder="177 cm" className="focus:outline-none"/>
                    </div>

                    <div className="py-2 px-4">
                        <label className="font-bold block">Quantas vezes você treina na semana?</label>
                        <input 
                        type="text"
                        value={qtdAtiFis}
                        onChange={e => setQtdAtiFis(e.target.value)}
                        placeholder="3 vezes" className="focus:outline-none"/>
                    </div>
                </section>

                <div className="mt-8 flex justify-end">
                    <button type="submit" className="border-2 bg-violet-500 text-violet-50 font-semibold px-2 py-1 rounded hover:cursor-pointer hover:bg-transparent hover:border-violet-500 hover:text-violet-500 transition duration-300 ease-in-out">Calcular</button>
                </div>
            </form>

            {result && (
                <section className="border-t border-gray-400 mt-8">
                    <h3 className="font-bold text-xl my-8">Resultado</h3>
                    <p className="px-2 py-1 border border-violet-500 bg-violet-200 text-violet-950 font-medium capitalize rounded">{result}</p>

                    <div className="mt-4 border border-sky-500 p-4 rounded">
                        <h3 className="text-xl font-bold text-sky-500 uppercase mb-4">Sua taxa metábolica basal</h3>
                        <div className="flex items-center justify-around">
                            <span className="text-3xl font-bold">{taxaMb} kcal</span>
                            <p>{info.peso} kg atualmente</p>
                            <p>{info.treino} vezes por semana</p>
                        </div>
                    </div>

                    <div className="mt-4 border border-violet-500 p-4 rounded">
                        <h3 className="text-xl font-bold text-violet-500 uppercase mb-4">Se busca emagrecer!</h3>
                        <p>Seu consumo de calorias é de <span className="text-xl font-bold">{taxaMb}</span> kcal. Para um deficit é recomendado entre 300 à 500 cal.</p>
                        <p >Se buscar perder peso então saiba que seu peso normal na tabela IMC seria de {relatorio.difere}. Você precisa perder <strong>{relatorio.res}</strong>.</p>
                    </div>

                    <div className="mt-4 border border-orange-500 p-4 rounded">
                        <h3 className="text-xl font-bold text-orange-500 uppercase mb-4">Se busca manutenção!</h3>
                        <p>Seu consumo de calorias é de <span className="text-xl font-bold">{taxaMb}</span> kcal. Para um superávit calorico é recomendado entre 300 à 500 cal. Trace uma meta de peso e consulte um profissioanl da nutrição.</p>
                    </div>

                    <div className="mt-4 border border-green-500 p-4 rounded">
                        <h3 className="text-xl font-bold text-green-500 uppercase mb-4">Se busca hipetrofiar!</h3>
                        <p>Seu consumo de calorias é de <span className="text-xl font-bold">{taxaMb}</span> kcal. Para um superávit calorico é recomendado entre 300 à 500 cal. Trace uma meta de peso e consulte um profissioanl da nutrição.</p>
                    </div>

                </section>
            )}
        </div>
    )
}
