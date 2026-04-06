import Cat from "@/components/Cat";
import Descricao from "@/components/Descricao";
import MeuComponente from "@/components/MeuComponente"; // importação usa @ para definir diretório raiz do arquivo atual
import User from "@/components/User";

export default function Home() {
  return (
    <>
      <h1>Olá, mundo!</h1>
      <p>Bem-vindo ao meu primeiro site em React.</p>
      <MeuComponente />
      <br />
      <User/>
      <br />
      {/* Chamando componente Descricao e passando dados externos a ele */}
      <Descricao cidade="Registro-SP" idade={18}/>
      <br />
      <Cat nome="Garfield" raca="Faminto" idade={5} nomeDono="Jhon" />
    </>
  );
}
