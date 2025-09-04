import Image from "next/image";

export default function Home() {
  return (
<div className="min-h-screen bg-white flex flex-col items-center justify-center">    
  <div className="py-12 bg-white text-center">
    <h2 className="font-[Poppins] text-[34px] font-medium text-black">
      Escolha o <span className="text-green-600">plano contábil</span> ideal <br />
      para sua empresa
    </h2>

    {/* Cards */}
    <div className="mt-10 flex flex-col md:flex-row items-stretch justify-center gap-[83px] relative">

      {/* Plano PJ Plus (esquerda) */}
      <div className="text-black rounded-[32px] h-[507px] bg-gray-100 shadow-xl p-6 w-80 z-10 -mt-6">
        <h3 className="text-[34px] font-medium">Plano PJ Plus</h3>
        <p className="line-through text-gray-400 text-sm">de R$320</p>
        <p className="text-2xl font-bold mt-1">R$249 <span className="text-sm font-normal">MENSAL</span></p>
        <ul className="text-left mt-4 space-y-2 text-sm text-gray-700">
          <li>✔️ Tudo que contém no Plano PJ</li>
          <li>✔️ Entrega do IR (pessoa física)</li>
          <li>✔️ Relatórios contábeis mensais</li>
          <li>✔️ Multibenefícios</li>
        </ul>
        <button className="mt-6 w-full bg-blue-100 text-blue-600 py-2 rounded hover:bg-blue-200">
          Comece grátis
        </button>
      </div>

      {/* Plano PJ (destaque central elevado) */}
      <div className="text-black rounded-[32px] h-[507px] bg-gray-100 shadow-xl p-6 w-80 z-10 -mt-6">
        <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
          MAIS CONTRATADO
        </div>
        <h3 className="text-[34px] font-medium">Plano PJ</h3>
        <p className="line-through text-gray-400 text-sm">de R$240</p>
        <p className="text-2xl font-bold mt-1">R$199 <span className="text-sm font-normal">MENSAL</span></p>
        <ul className="text-left mt-4 space-y-2 text-sm text-gray-700">
          <li>✔️ Abertura Gratuita</li>
          <li>✔️ Certificado digital e CNPJ</li>
          <li>✔️ Relatórios e suporte</li>
          <li>✔️ Atendimento via telefone e WhatsApp</li>
        </ul>
        <button className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Comece grátis
        </button>
      </div>

      {/* Plano PJ VIP (direita) */}
      <div className="text-black rounded-[32px] h-[507px] bg-gray-100 shadow-xl p-6 w-80 z-10 -mt-6">
        <h3 className="text-[34px] font-medium">Plano PJ VIP</h3>
        <p className="line-through text-gray-400 text-sm">de R$500</p>
        <p className="text-2xl font-bold mt-1">R$329 <span className="text-sm font-normal">MENSAL</span></p>
        <ul className="text-left mt-4 space-y-2 text-sm text-gray-700">
          <li>✔️ Tudo que contém no Plano PJ Plus</li>
          <li>✔️ Gestão financeira completa</li>
          <li>✔️ Pré-lucro de 2 sócios/3 pró-labores</li>
          <li>✔️ Distribuição de lucros</li>
        </ul>
        <button className="mt-6 w-full bg-blue-100 text-blue-600 py-2 rounded hover:bg-blue-200">
          Comece grátis
        </button>
      </div>
    </div>
  </div>
</div>
  );
}
