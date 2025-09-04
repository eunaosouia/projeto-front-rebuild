import Image from "next/image";

export default function Home() {
  return (
<div className="min-h-screen bg-white flex flex-col items-center justify-center">    
  <div className="py-12 bg-white text-center">
    <h2 className="pb-20 font-[Poppins] text-[34px] font-medium text-black">
      Escolha o <span className="text-green-600">plano contábil</span> ideal <br />
      para sua empresa
    </h2>
    <div className="gap-4 flex flex-row justify-center text-center pb-20"> 
      <img className="h-[98px] w-[142px]" src="/play.png" alt="vídeo" />
      <h4 className="mt-[34px] font-[Poppins] text-[20px] font-medium text-black">Entenda os planos:</h4>
    </div>


    {/* Cards */}
    <div className="mt-10 flex flex-col md:flex-row justify-center gap-[60px] relative">

      {/* Plano PJ Plus (esquerda) preço intermediario estratégia de marketing aplicada */}
      <div className="-mt-18 rounded-[32px] bg-green-300 h-[537px] pt-[70px]">
        <p className="-mt-15 font-extralight font-[Poppins] text-white shadow-2xl absolute top-0 left-12">Melhor custo benefício</p>
        <div className="text-black rounded-[32px] h-[507px] bg-gray-100 shadow-2xl p-6  z-10 -mt-6">
          <h3 className="text-[34px] font-medium">Plano PJ Plus</h3>
          <p className="line-through text-gray-400 text-sm">de R$320</p>
          <p className="text-[16px] font-normal">R$<span className="text-[42px] font-normal">249</span>MENSAL</p>
          <div className="text-[12px]">
            <p>Faturamento Mensal: Ideal até 100 mil*</p>
            <p>Notas fiscais: até 50 notas/mês</p>
          </div>
          <ul className="space-y-[16px] pt-7 text-left mt-4 text-sm text-gray-700">
            <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Tudo que contém no Plano PJ</li>
            <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" /> Entrega do IR (pessoa física)</li>
            <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" /> Relatórios contábeis mensais</li>
            <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" /> Multibenefícios</li>
          </ul>
          <button className="mt-15 w-full bg-blue-100 text-blue-600  py-2 rounded-[64px] hover:bg-blue-200">
            Comece grátis
          </button>
        </div>
      </div>

      {/* Plano PJ (destaque central elevado) */}
      <div className="text-black rounded-[32px] h-[520px] bg-gray-100 shadow-2xl p-6 w-[278px] z-10 -mt-10">
          <h3 className="text-[34px] font-medium">Plano PJ</h3>
          <p className="line-through text-gray-400 text-sm">de R$240</p>
          <p className="text-[16px] font-normal">R$<span className="text-[42px] font-normal">199</span>MENSAL</p>
          <div className="text-[12px]">
            <p>Faturamento Mensal: Ideal até 50 mil*</p>
            <p>Notas fiscais: até 10 notas/mês</p>
          </div>
        <ul className="w-[250px] space-y-[16px] items-center text-left mt-4 text-sm text-gray-700">
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Abertura Gratuita</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Certificado digital e-CNPJ</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Plataforma com emissor e gestão financeira</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Contabilidade, pró-labore e entrega de as obrigações com o governo</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" /> Atendimento whatsapp, e-mail, telefone e video</li>
        </ul>
        <button className="mt-6 w-full rounded-[64px] bg-blue-600 text-white py-2 hover:bg-blue-700">
          Comece grátis
        </button>
      </div>

      {/* Plano PJ VIP (direita) */}
      <div className="text-black rounded-[32px] h-[507px] bg-gray-100 shadow-2xl p-6 w-[278px] z-10 -mt-6">
        <h3 className="text-[34px] font-medium">Plano PJ</h3>
          <p className="line-through text-gray-400 text-sm">de R$R$500</p>
          <p className="text-[16px] font-normal">R$<span className="text-[42px] font-normal">329</span>MENSAL</p>
          <div className="text-[12px]">
            <p>Faturamento Mensal: Ideal até 100 mil*</p>
            <p>Notas fiscais: até 100 notas/mês</p>
          </div>
        <ul className="w-[250px] space-y-[16px] items-center text-left mt-4 text-sm text-gray-700">
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/image.png" alt="right emote" />Tudo que contém o Plano PJ e Plus</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" />Gestão financeira completa (i)</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" />Pró-labore até 2 sócios(as) grátis</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" />Pagamentos de contas</li>
          <li className="flex flex-row gap-4 items-center text-[12px]"><img className="h-[20px] w-[20px]" src="/plusicon.png" alt="right emote" />Distribuição de lucros</li>
        </ul>
        <button className="mt-13 w-full bg-blue-100 text-blue-600 py-2 rounded-[64px] hover:bg-blue-200">
          Comece grátis
        </button>
      </div>
    </div>
  </div>
</div>
  );
}
