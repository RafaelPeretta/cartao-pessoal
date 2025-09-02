import React, { useState, useEffect } from 'react';
import './estilos.css'; // O nome do arquivo CSS também foi alterado

// Componente principal da aplicação
export default function App() {
  // --- ESTADO (useState) ---
  const [nome, setNome] = useState(() => localStorage.getItem('perfil_nome') || '');
  const [cargo, setCargo] = useState(() => localStorage.getItem('perfil_cargo') || '');
  const [biografia, setBiografia] = useState(() => localStorage.getItem('perfil_biografia') || '');
  
  const [urlImagem, setUrlImagem] = useState(
    () => localStorage.getItem('perfil_urlImagem') || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop'
  );
  const [urlBanner, setUrlBanner] = useState(
    () => localStorage.getItem('perfil_urlBanner') || 'https://images.unsplash.com/photo-1581337497398-74c35b3b3b18?q=80&w=1974&auto=format&fit=crop'
  );
  const [urlFundo, setUrlFundo] = useState(
    () => localStorage.getItem('perfil_urlFundo') || 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop'
  );
  
  // --- EFEITO (useEffect) ---
  useEffect(() => {
    localStorage.setItem('perfil_nome', nome);
    localStorage.setItem('perfil_cargo', cargo);
    localStorage.setItem('perfil_biografia', biografia);
    localStorage.setItem('perfil_urlImagem', urlImagem);
    localStorage.setItem('perfil_urlBanner', urlBanner);
    localStorage.setItem('perfil_urlFundo', urlFundo);
  }, [nome, cargo, biografia, urlImagem, urlBanner, urlFundo]);


  // --- RENDERIZAÇÃO (JSX) ---
  return (
    <main className="fundo-principal" style={{ backgroundImage: `url(${urlFundo})` }}>
      <div className="conteudo-principal">
        <div className="layout-em-grid">
          
          <div className="secao-formulario">
            <h1>Personalize seu Cartão</h1>
            <form>
              <div className="grupo-formulario">
                <label htmlFor="nome">Nome do Usuário</label>
                <input
                  type="text"
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite seu nome"
                />
              </div>
              
              <div className="grupo-formulario">
                <label htmlFor="cargo">Cargo ou Título</label>
                <input
                  type="text"
                  id="cargo"
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                  placeholder="Digite seu cargo"
                />
              </div>
              
              <div className="grupo-formulario">
                <label htmlFor="biografia">Biografia</label>
                <textarea
                  id="biografia"
                  rows="3"
                  value={biografia}
                  onChange={(e) => setBiografia(e.target.value)}
                  placeholder="Fale um pouco sobre você..."
                ></textarea>
              </div>

              <div className="grupo-formulario">
                <label htmlFor="urlImagem">URL da Imagem de Perfil</label>
                <input
                  type="text"
                  id="urlImagem"
                  value={urlImagem}
                  onChange={(e) => setUrlImagem(e.target.value)}
                  placeholder="https://exemplo.com/imagem.png"
                />
              </div>

               <div className="grupo-formulario">
                <label htmlFor="urlBanner">URL do Banner do Cartão</label>
                <input
                  type="text"
                  id="urlBanner"
                  value={urlBanner}
                  onChange={(e) => setUrlBanner(e.target.value)}
                  placeholder="https://exemplo.com/banner.png"
                />
              </div>

              <div className="grupo-formulario">
                <label htmlFor="urlFundo">URL do Fundo da Página</label>
                <input
                  type="text"
                  id="urlFundo"
                  value={urlFundo}
                  onChange={(e) => setUrlFundo(e.target.value)}
                  placeholder="https://exemplo.com/fundo.png"
                />
              </div>
            </form>
          </div>
          
          <div className="secao-visualizacao-cartao">
            <div className="cartao-de-perfil">
              <div
                className="banner-do-cartao"
                style={{ backgroundImage: `url(${urlBanner})` }}
                aria-label="Banner do cartão de perfil"
              ></div>
              
              <div className="container-imagem-perfil">
                <img
                  src={urlImagem}
                  alt="Foto do Perfil"
                  className="imagem-de-perfil"
                  onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/150x150/cccccc/333333?text=Erro'; }}
                />
              </div>
              
              <div className="conteudo-do-cartao">
                <h2>{nome}</h2>
                <p className="cargo-titulo">{cargo}</p>
                <p className="biografia-texto">{biografia}</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}