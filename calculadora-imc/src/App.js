import { useState } from "react";
import "./App.css";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState("");

  function calcularIMC() {
    const alturaMetros = parseFloat(altura);
    const pesoValor = parseFloat(peso);

    if (!alturaMetros || !pesoValor) {
      alert("Preencha todos os campos");
      return;
    }

    const resultado = pesoValor / (alturaMetros * alturaMetros);
    const imcFinal = resultado.toFixed(2);
    setImc(imcFinal);

    if (resultado < 18.5) setClassificacao("Abaixo do peso");
    else if (resultado < 25) setClassificacao("Peso normal");
    else if (resultado < 30) setClassificacao("Sobrepeso");
    else if (resultado < 35) setClassificacao("Obesidade grau I");
    else if (resultado < 40) setClassificacao("Obesidade grau II");
    else setClassificacao("Obesidade grau III");
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Altura (ex: 1.75)"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
      />

      <input
        type="number"
        placeholder="Peso (kg)"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />

      <button onClick={calcularIMC}>Calcular</button>

      {imc && (
        <div className="resultado">
          <h2>IMC: {imc}</h2>
          <h3>Classificação: {classificacao}</h3>
        </div>
      )}
    </div>
  );
}

export default App;