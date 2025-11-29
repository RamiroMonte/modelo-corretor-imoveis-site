import Image from "next/image";

export default function Home() {
  // ==========================================
  // CONFIGURAÇÕES DO CORRETOR - EDITE AQUI
  // ==========================================
  const corretorNome = "João Silva";
  const corretorCRECI = "123456-F";
  const corretorDescricao = "Corretor de imóveis há mais de 10 anos, especializado em imóveis residenciais e comerciais na região metropolitana.";

  const whatsappNumero = "5511999999999";
  const whatsappLink = `https://wa.me/${whatsappNumero}`;
  const whatsappMessage = `https://wa.me/${whatsappNumero}?text=Olá!%20Vi%20seu%20site%20e%20gostaria%20de%20mais%20informações%20sobre%20imóveis.`;

  const telefone = "(11) 99999-9999";
  const email = "corretor@email.com";
  const instagram = "@corretorjoaosilva";
  const instagramLink = "https://instagram.com/corretorjoaosilva";

  const endereco = "Av. Paulista, 1000 - São Paulo, SP";
  const regiaoAtendimento = "São Paulo e Região Metropolitana";

  // ==========================================
  // IMÓVEIS EM DESTAQUE - EDITE AQUI
  // ==========================================
  const imoveis = [
    {
      id: 1,
      titulo: "Apartamento Alto Padrão",
      tipo: "Apartamento",
      transacao: "Venda",
      preco: "R$ 1.200.000",
      endereco: "Jardins, São Paulo - SP",
      quartos: 3,
      banheiros: 2,
      vagas: 2,
      area: 120,
      imagem: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      destaque: true,
    },
    {
      id: 2,
      titulo: "Casa com Piscina",
      tipo: "Casa",
      transacao: "Venda",
      preco: "R$ 2.500.000",
      endereco: "Alphaville, Barueri - SP",
      quartos: 4,
      banheiros: 4,
      vagas: 4,
      area: 350,
      imagem: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      destaque: true,
    },
    {
      id: 3,
      titulo: "Studio Moderno",
      tipo: "Apartamento",
      transacao: "Aluguel",
      preco: "R$ 3.500/mês",
      endereco: "Vila Madalena, São Paulo - SP",
      quartos: 1,
      banheiros: 1,
      vagas: 1,
      area: 45,
      imagem: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      destaque: false,
    },
    {
      id: 4,
      titulo: "Cobertura Duplex",
      tipo: "Cobertura",
      transacao: "Venda",
      preco: "R$ 3.800.000",
      endereco: "Moema, São Paulo - SP",
      quartos: 4,
      banheiros: 5,
      vagas: 3,
      area: 280,
      imagem: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      destaque: true,
    },
    {
      id: 5,
      titulo: "Apartamento Compacto",
      tipo: "Apartamento",
      transacao: "Venda",
      preco: "R$ 450.000",
      endereco: "Tatuapé, São Paulo - SP",
      quartos: 2,
      banheiros: 1,
      vagas: 1,
      area: 55,
      imagem: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      destaque: false,
    },
    {
      id: 6,
      titulo: "Casa em Condomínio",
      tipo: "Casa",
      transacao: "Aluguel",
      preco: "R$ 8.000/mês",
      endereco: "Granja Viana, Cotia - SP",
      quartos: 3,
      banheiros: 3,
      vagas: 2,
      area: 200,
      imagem: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      destaque: false,
    },
  ];

  // ==========================================
  // DEPOIMENTOS - EDITE AQUI
  // ==========================================
  const depoimentos = [
    {
      nome: "Maria Santos",
      texto: "O João foi excepcional! Encontrou o apartamento perfeito para nossa família em tempo recorde. Super atencioso e profissional.",
      foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    },
    {
      nome: "Carlos Oliveira",
      texto: "Vendeu minha casa em menos de 30 dias pelo valor que eu esperava. Recomendo de olhos fechados!",
      foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    },
    {
      nome: "Ana Paula",
      texto: "Profissional íntegro e transparente. Me ajudou muito na compra do meu primeiro imóvel, explicando cada detalhe.",
      foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    },
  ];

  // ==========================================
  // DIFERENCIAIS - EDITE AQUI
  // ==========================================
  const diferenciais = [
    {
      icone: "🏠",
      titulo: "Amplo Portfólio",
      descricao: "Mais de 100 imóveis disponíveis para venda e locação",
    },
    {
      icone: "📋",
      titulo: "Documentação",
      descricao: "Assessoria completa em toda documentação e financiamento",
    },
    {
      icone: "🤝",
      titulo: "Atendimento Personalizado",
      descricao: "Entendo suas necessidades para encontrar o imóvel ideal",
    },
    {
      icone: "⚡",
      titulo: "Agilidade",
      descricao: "Resposta rápida e negociação eficiente",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto max-w-7xl px-4">
          {/* Top bar */}
          <div className="hidden md:flex items-center justify-between py-2 text-sm border-b border-gray-100">
            <div className="flex items-center gap-6 text-gray-600">
              <a href={`tel:${whatsappNumero}`} className="flex items-center gap-2 hover:text-blue-900 transition-colors">
                <span>📞</span> {telefone}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-blue-900 transition-colors">
                <span>✉️</span> {email}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-500">CRECI: {corretorCRECI}</span>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-600 transition-colors">
                Instagram
              </a>
            </div>
          </div>
          {/* Main nav */}
          <div className="flex items-center justify-between py-3 md:py-4">
            <a href="#inicio" className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-amber-400 font-bold text-lg md:text-xl">JS</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-lg md:text-xl font-bold text-gray-800">{corretorNome}</p>
                <p className="text-xs text-gray-500">Corretor de Imóveis</p>
              </div>
            </a>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Início</a>
              <a href="#imoveis" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Imóveis</a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Sobre</a>
              <a href="#depoimentos" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Depoimentos</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Contato</a>
            </nav>
            <a
              href={whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2.5 md:px-6 md:py-3 rounded-lg transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 text-sm md:text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span className="hidden sm:inline">Fale Comigo</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-32 md:pt-40 pb-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt="Casa moderna"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/85 to-blue-900/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 text-amber-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              CRECI {corretorCRECI}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Encontre o <span className="text-amber-400">Imóvel Ideal</span> para Você
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Assessoria completa na compra, venda e locação de imóveis.
              Atendimento personalizado em {regiaoAtendimento}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#imoveis"
                className="inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-amber-500/25 hover:-translate-y-1 text-lg"
              >
                Ver Imóveis
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </a>
              <a
                href={whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all text-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-amber-400">10+</p>
                <p className="text-gray-400 text-sm">Anos de Experiência</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-amber-400">500+</p>
                <p className="text-gray-400 text-sm">Imóveis Vendidos</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-amber-400">98%</p>
                <p className="text-gray-400 text-sm">Clientes Satisfeitos</p>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-amber-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-6 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
            {diferenciais.map((item, index) => (
              <div key={index} className="flex items-center gap-4 text-white py-4">
                <span className="text-3xl">{item.icone}</span>
                <div>
                  <h3 className="font-semibold">{item.titulo}</h3>
                  <p className="text-blue-200 text-sm">{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Imóveis em Destaque */}
      <section id="imoveis" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Portfólio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">
              Imóveis em Destaque
            </h2>
            <p className="text-gray-600 text-lg">
              Confira alguns dos melhores imóveis disponíveis para venda e locação.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {imoveis.map((imovel) => (
              <div
                key={imovel.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={imovel.imagem}
                    alt={imovel.titulo}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      imovel.transacao === "Venda"
                        ? "bg-blue-900 text-white"
                        : "bg-amber-500 text-blue-950"
                    }`}>
                      {imovel.transacao}
                    </span>
                    {imovel.destaque && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500 text-white">
                        Destaque
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-bold text-xl drop-shadow-lg">{imovel.preco}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-amber-600 font-medium mb-1">{imovel.tipo}</p>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{imovel.titulo}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {imovel.endereco}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                        {imovel.quartos}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
                        {imovel.banheiros}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        {imovel.vagas}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                        {imovel.area}m²
                      </span>
                    </div>
                  </div>
                  <a
                    href={`${whatsappMessage}&text=Olá!%20Tenho%20interesse%20no%20imóvel:%20${encodeURIComponent(imovel.titulo)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-4 py-3 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Tenho Interesse
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href={whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-900 hover:text-blue-700 font-semibold text-lg"
            >
              Ver todos os imóveis disponíveis
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                  alt={corretorNome}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-gray-800">CRECI</p>
                    <p className="text-gray-600">{corretorCRECI}</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Sobre Mim</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
                {corretorNome}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {corretorDescricao}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Meu compromisso é oferecer um atendimento transparente e personalizado,
                entendendo suas necessidades para encontrar o imóvel que melhor se adequa
                ao seu momento de vida e objetivos financeiros.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-700">Compra e venda de imóveis</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-700">Locação residencial e comercial</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-700">Assessoria em financiamento</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-700">Avaliação de imóveis</span>
                </div>
              </div>
              <a
                href={whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Fale Comigo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Quer vender ou alugar seu imóvel?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Faço uma avaliação gratuita do seu imóvel e cuido de toda a
            documentação e divulgação. Entre em contato!
          </p>
          <a
            href={whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-10 py-5 rounded-xl transition-all hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-1 text-xl"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Solicitar Avaliação Grátis
          </a>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Depoimentos</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">
              O que dizem meus clientes
            </h2>
            <p className="text-gray-600 text-lg">
              A satisfação dos meus clientes é minha maior conquista.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {depoimentos.map((depoimento, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">&ldquo;{depoimento.texto}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={depoimento.foto}
                      alt={depoimento.nome}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{depoimento.nome}</p>
                    <p className="text-sm text-gray-500">Cliente</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Contato</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
                Vamos conversar?
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Estou pronto para ajudá-lo a encontrar o imóvel ideal ou vender/alugar
                seu imóvel. Entre em contato por qualquer um dos canais abaixo.
              </p>
              <div className="space-y-4">
                <a href={whatsappMessage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group border border-green-100">
                  <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors">WhatsApp</p>
                    <p className="text-green-600 font-medium">{telefone}</p>
                  </div>
                </a>
                <a href={`tel:${whatsappNumero}`} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group border border-gray-200">
                  <div className="w-14 h-14 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 group-hover:text-blue-900 transition-colors">Telefone</p>
                    <p className="text-gray-600 font-medium">{telefone}</p>
                  </div>
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group border border-gray-200">
                  <div className="w-14 h-14 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 group-hover:text-blue-900 transition-colors">E-mail</p>
                    <p className="text-gray-600 font-medium">{email}</p>
                  </div>
                </a>
                <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors group border border-pink-100">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 group-hover:text-pink-600 transition-colors">Instagram</p>
                    <p className="text-pink-600 font-medium">{instagram}</p>
                  </div>
                </a>
              </div>
            </div>
            <div>
              <div className="bg-gray-50 rounded-2xl p-8 h-full border border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">Região de Atendimento</p>
                    <p className="text-gray-600 mt-1">{regiaoAtendimento}</p>
                  </div>
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden mb-6 bg-gray-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1598156968836!2d-46.65512442466928!3d-23.564611178810444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  ></iframe>
                </div>
                <div className="text-center">
                  <p className="text-gray-500 text-sm mb-4">Atendimento de Segunda a Sábado</p>
                  <p className="text-gray-800 font-semibold">09h às 18h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-gray-400">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Logo e descrição */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-800 to-blue-700 rounded-xl flex items-center justify-center">
                  <span className="text-amber-400 font-bold text-xl">JS</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-white">{corretorNome}</span>
                  <p className="text-xs text-gray-500">Corretor de Imóveis</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Seu parceiro de confiança na busca pelo imóvel ideal.
                Atendimento personalizado e transparente.
              </p>
              <p className="text-amber-400 font-semibold">CRECI: {corretorCRECI}</p>
            </div>

            {/* Serviços */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Serviços</h3>
              <ul className="space-y-3">
                <li><span className="text-amber-500 mr-2">›</span> Compra de Imóveis</li>
                <li><span className="text-amber-500 mr-2">›</span> Venda de Imóveis</li>
                <li><span className="text-amber-500 mr-2">›</span> Locação</li>
                <li><span className="text-amber-500 mr-2">›</span> Avaliação de Imóveis</li>
                <li><span className="text-amber-500 mr-2">›</span> Assessoria em Financiamento</li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Links Rápidos</h3>
              <ul className="space-y-3">
                <li><a href="#inicio" className="hover:text-amber-400 transition-colors"><span className="text-amber-500 mr-2">›</span> Início</a></li>
                <li><a href="#imoveis" className="hover:text-amber-400 transition-colors"><span className="text-amber-500 mr-2">›</span> Imóveis</a></li>
                <li><a href="#sobre" className="hover:text-amber-400 transition-colors"><span className="text-amber-500 mr-2">›</span> Sobre</a></li>
                <li><a href="#depoimentos" className="hover:text-amber-400 transition-colors"><span className="text-amber-500 mr-2">›</span> Depoimentos</a></li>
                <li><a href="#contato" className="hover:text-amber-400 transition-colors"><span className="text-amber-500 mr-2">›</span> Contato</a></li>
              </ul>
            </div>

            {/* Contato */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="text-amber-400">📱</span>
                  <span className="text-white">{telefone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-amber-400">✉️</span>
                  <span className="text-white text-sm">{email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-amber-400">📍</span>
                  <span className="text-white text-sm">{regiaoAtendimento}</span>
                </li>
              </ul>
              <div className="flex gap-3 mt-6">
                <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-900 hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400 rounded-lg flex items-center justify-center transition-all">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-900 hover:bg-green-500 rounded-lg flex items-center justify-center transition-all">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-blue-900">
          <div className="mx-auto max-w-7xl px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} <span className="text-amber-400">{corretorNome}</span> – Corretor de Imóveis. Todos os direitos reservados.
              </p>
              <p className="text-sm text-gray-500">
                CRECI: {corretorCRECI}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href={whatsappMessage}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:shadow-green-500/30 transition-all hover:scale-110 group"
        aria-label="Chamar no WhatsApp"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="absolute right-full mr-4 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Fale comigo!
        </span>
      </a>
    </div>
  );
}
