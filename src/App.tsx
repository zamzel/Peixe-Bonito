import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Fish, Users, ChefHat, Star, Menu, X } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src="/image copy.png" alt="Peixe Bonito Logo" className="w-12 h-12" />
            <span className={`text-2xl font-bold ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              Peixe Bonito
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['início', 'quem-somos', 'pesque-pague', 'porcoes', 'contato'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize hover:text-teal-400 transition-colors ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${scrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-sm border-t">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {['início', 'quem-somos', 'pesque-pague', 'porcoes', 'contato'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-left text-gray-700 hover:text-teal-600 transition-colors"
                >
                  {item.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="início"
        className="h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/image.png')`
        }}
      >
        <div className="text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Pesqueiro Peixe Bonito
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            Pesca, Lazer e Porções de Dar Água na Boca
          </p>
          <a
            href="https://wa.me/5511999999999?text=Olá! Gostaria de reservar uma mesa no Pesqueiro Peixe Bonito"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Phone className="w-6 h-6 mr-3" />
            Reserve sua mesa no WhatsApp
          </a>
        </div>
      </section>

      {/* Quem Somos */}
      <section id="quem-somos" className="py-20 bg-gradient-to-b from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-8">Quem Somos</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="/imagefamiliapeixebonito.jpg"
                  alt="Família feliz pescando no Pesqueiro Peixe Bonito"
                  className="w-full h-auto object-cover rounded-lg shadow-xl"
                />
              </div>
              <div className="text-left">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Há mais de 5 anos, o Pesqueiro Peixe Bonito é o refúgio perfeito para quem busca 
                  momentos de tranquilidade e diversão em família. Localizado em meio à natureza 
                  exuberante, oferecemos uma experiência única que combina a emoção da pesca esportiva 
                  com o prazer de uma boa mesa.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Nosso espaço foi pensado para receber desde pescadores experientes até famílias 
                  com crianças, proporcionando um ambiente seguro, acolhedor e cheio de natureza. 
                  Aqui, cada visita é uma oportunidade de se reconectar com o que realmente importa.
                </p>
                <div className="flex items-center space-x-4 text-teal-600">
                  <Users className="w-6 h-6" />
                  <span className="font-semibold">Ambiente 100% Familiar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pesque-Pague */}
      <section id="pesque-pague" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Experiência de Pesca</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Fish className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Variedade de Peixes</h3>
                <p className="text-gray-600">
                  Tilápias, carpas, tambaquis e pintados. Peixes sempre frescos e de qualidade.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Estrutura Completa</h3>
                <p className="text-gray-600">
                  Lagos preparados, equipamentos disponíveis e espaços cobertos para toda família.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-teal-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Para Toda Família</h3>
                <p className="text-gray-600">
                  Espaço seguro para crianças, com playground e área de lazer para os pequenos.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Venha Viver essa Experiência!</h3>
              <p className="text-lg mb-6">
                Aluguel de equipamentos, iscas disponíveis e preparo do seu peixe na hora!
              </p>
              <a
                href="https://wa.me/5511999999999"
                className="inline-flex items-center bg-white text-teal-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Saiba Mais no WhatsApp
              </a>
            </div>

            {/* Galeria de Peixes Pescados */}
            <div className="mt-16">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Peixes Pescados por Nossos Clientes</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img
                      src="/imagepesqueiro1.jpg"
                      alt="Cliente feliz com peixe pescado no Pesqueiro Peixe Bonito"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-white text-sm font-semibold">Pintado espetacular!</p>
                    </div>
                  </div>
                </div>
                
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img
                      src="/imagepesqueiro2.jpg"
                      alt="Casal feliz com grande peixe pescado"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-white text-sm font-semibold">Equipe vencedora!</p>
                    </div>
                  </div>
                </div>
                
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img
                      src="/imagepesqueiro3.jpg"
                      alt="Grupo de amigos com peixe gigante"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-white text-sm font-semibold">Casal de sorte!</p>
                    </div>
                  </div>
                </div>
                
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img
                      src="/imagepesqueiro4.jpg"
                      alt="Pescador com pintado pescado"
                      className="w-full h-32 md:h-40 object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-white text-sm font-semibold">Peixe gigante!</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center mt-8">
                <div className="bg-green-50 rounded-xl p-6 inline-block">
                  <Fish className="w-10 h-10 text-green-600 mx-auto mb-3" />
                  <p className="text-gray-700 font-medium">
                    Estes são alguns dos peixes pescados recentemente por nossos visitantes!
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Venha você também fazer parte desta galeria de sucessos!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Porções */}
      <section id="porcoes" className="py-20 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Nossas Deliciosas Porções</h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Sabores que fazem qualquer pescaria ainda melhor!
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Peixe Frito"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Peixe Frito</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Batata Frita"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Batata Frita</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/616401/pexels-photo-616401.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Frango à Passarinho"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Frango à Passarinho</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Mandioca"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Mandioca</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/7218637/pexels-photo-7218637.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Linguiça Acebolada"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Linguiça Acebolada</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/6210962/pexels-photo-6210962.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Pastéis"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Pastéis</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Bebidas Geladas"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Bebidas Geladas</h3>
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src="https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Porção Mista"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold">Porção Mista</h3>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <div className="bg-white rounded-2xl p-6 shadow-lg inline-block">
                <ChefHat className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <p className="text-gray-700 text-lg font-medium">
                  Todos os pratos feitos na hora com ingredientes frescos e tempero especial da casa!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Localização e Contato */}
      <section id="contato" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Como Chegar</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-teal-600 mt-1" />
                      <div>
                        <p className="font-semibold text-gray-800">Endereço</p>
                        <p className="text-gray-600">Estrada Rural, Km 15 - Interior de São Paulo</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-green-600 mt-1" />
                      <div>
                        <p className="font-semibold text-gray-800">Telefone</p>
                        <p className="text-gray-600">(11) 99999-9999</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-blue-600 mt-1" />
                      <div>
                        <p className="font-semibold text-gray-800">Horário de Funcionamento</p>
                        <p className="text-gray-600">Sábados, Domingos e Feriados</p>
                        <p className="text-gray-600">Das 7h às 17h</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <a
                      href="https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre o Pesqueiro Peixe Bonito"
                      className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-full font-semibold transition-colors flex items-center justify-center"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Entre em Contato pelo WhatsApp
                    </a>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <MapPin className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-lg font-semibold">Mapa do Google</p>
                    <p className="text-sm">Localização do Pesqueiro Peixe Bonito</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <img src="/image copy.png" alt="Peixe Bonito Logo" className="w-10 h-10" />
                  <span className="text-2xl font-bold">Peixe Bonito</span>
                </div>
                <p className="text-gray-300">
                  Seu refúgio perfeito para pesca, lazer e boa comida em meio à natureza.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-bold mb-4">Horário de Funcionamento</h4>
                <div className="space-y-2 text-gray-300">
                  <p><strong>Sábados:</strong> 7h às 17h</p>
                  <p><strong>Domingos:</strong> 7h às 17h</p>
                  <p><strong>Feriados:</strong> 7h às 17h</p>
                  <p className="text-sm text-gray-400 mt-2">*Fechado de segunda a sexta</p>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-bold mb-4">Contato Rápido</h4>
                <div className="space-y-3">
                  <a
                    href="tel:11999999999"
                    className="flex items-center text-gray-300 hover:text-teal-400 transition-colors"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    (11) 99999-9999
                  </a>
                  <a
                    href="https://wa.me/5511999999999"
                    className="flex items-center text-gray-300 hover:text-green-400 transition-colors"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Pesqueiro Peixe Bonito. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      <a
        href="https://wa.me/5511999999999?text=Olá! Gostaria de reservar uma mesa no Pesqueiro Peixe Bonito"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-50"
        aria-label="Contato WhatsApp"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}

export default App;