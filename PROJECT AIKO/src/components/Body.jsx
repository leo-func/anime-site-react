import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './Body.css'

function body() {

  // Dicionarios
  const recommended_animes = [
    {
      title: 'Jujutsu Kaisen',
      image: 'https://upload.wikimedia.org/wikipedia/pt/4/4b/Jujutsu_Kaisen_Cover.png',
      audio: 'Dub | Leg',
      genre: 'Ação | Fantasia',
      age: 16,
      year: 2020,
      desc: 'Yuji, junto com seus amigos e outros feiticeiros Jujutsu, precisa aprender a controlar e usar a energia amaldiçoada de Sukuna para combater outras maldições e proteger a sociedade.',
      episodes: 47 
    },
    {
      title: 'Black Clover',
      image: 'https://static.wikia.nocookie.net/7fb4e123-0cec-48d5-bf2a-e62f30f69504/scale-to-width/755',
      audio: 'Dub | Leg',
      genre: 'Ação | Magia',
      age: 10,
      year: 2017,
      desc: 'Asta e Yuno são dois órfãos que sonham em se tornar o Rei Mago. Apesar de não ter magia, Asta ganha um misterioso grimório com uma espada antimagia.',
      episodes: 170
    },
    {
      title: 'Blue Lock',
      image: 'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=480,height=720/catalog/crunchyroll/b5621ff1277ed6ad1006b0c6f14900bb.jpg',
      audio: 'Dub | Leg',
      genre: 'Esporte | Drama',
      age: 10,
      year: 2022,
      desc: 'Após uma eliminação decepcionante da Copa do Mundo, o Japão cria o projeto Blue Lock: um campo de treinamento radical para encontrar o atacante egoísta perfeito.',
      episodes: 38 
    },
    {
      title: 'Kaiju Nº 8',
      image: 'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=480,height=720/catalog/crunchyroll/bb5785a9fe043b8331b7842068bfcb05.jpg',
      audio: 'Dub | Leg',
      genre: 'Ação | Ficção Científica',
      age: 16,
      year: 2024,
      desc: 'Kafka Hibino trabalha na limpeza de monstros gigantes, até que um incidente faz com que ele mesmo se torne um Kaiju com consciência humana.',
      episodes: 12 
    },
    
    {
      title: 'HI Score Girl',
      image: 'https://media.fstatic.com/IhcRccsgdWFij-0kYq3lz3dZONs=/322x478/smart/filters:format(webp)/media/movies/covers/2018/07/High_Score_Girl.jpg',
      audio: 'Dub | Leg',
      genre: 'Romance | Comédia',
      age: 10,
      year: 2018,
      desc: 'Haruo adora fliperamas e treina para se tornar um grande jogador. Porém, o garoto encontra uma oponente à altura: Akira, sua colega de classe surpreendentemente habilidosa. O que começa como uma rivalidade, logo se torna uma bela amizade.',
      episodes: 24 
    },

    {
      title: 'Dan Da Dan',
      image: 'https://a.storyblok.com/f/178900/4017x5680/230a8f2c5d/cr_dandadan_key.png/m/filters:quality(95)format(webp)',
      audio: 'Dub | Leg',
      genre: 'Sobrenatural | Comédia',
      age: 16,
      year: 2018,
      desc: 'Conta a história de Momo Ayase, uma estudante que acredita em fantasmas, e Ken Takakura (Okarun), que acredita em alienígenas. Eles decidem provar a validade de suas crenças, entrando em aventuras sobrenaturais que os levarão a enfrentar perigos e a questionar suas próprias crenças.',
      episodes: 12 
    },
    
  ];

  const latest_animes = [
    {title: 'TO BE HERO X', image: 'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=480,height=720/catalog/crunchyroll/a36f84cc9bfdc46c0023a3ea9c12c218.jpg', audio: 'Dub | Leg'},
    {title: 'LAZARUS', image:'https://animefhd.com/animes/capas/assistir-lazarus-todos-os-episodios-legendado-hd-animes-fhd-online.jpg', audio: 'Dub | Leg'}
  ]


  const heroImage = [ 
    {
      title: 'Black Clover',
      image: 'https://wallpapercat.com/w/full/a/c/5/79944-3840x2160-desktop-4k-black-clover-background-photo.jpg',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Black_Clover_Logo.png',
      desc: 'Em Black Clover, num mundo onde a magia é tudo, Asta, um garoto sem poderes mágicos, sonha em se tornar o Rei Mago, o mais poderoso cavaleiro mágico do reino. A sua jornada começa quando ele recebe um grimório, um livro mágico, que lhe concede o poder da antimagia, capaz de anular qualquer magia.',
      genres: 'Ação | Fantasia',
      age: 10
    },
    {
      title: 'Jujutsu Kaisen',
      image: 'https://wallpapercat.com/w/full/9/0/7/24708-3840x2160-desktop-4k-jujutsu-kaisen-tv-series-wallpaper.jpg',
      logo: 'https://1000logos.net/wp-content/uploads/2024/08/Jujutsu-Kaisen-Logo.png',
      desc: 'Yuji, junto com seus amigos e outros feiticeiros Jujutsu, precisa aprender a controlar e usar a energia amaldiçoada de Sukuna para combater outras maldições e proteger a sociedade.',
      genres: 'Ação | Sobrenatural',
      age: 16
    },
    {
      title: 'HI Score Girl',
      image: 'https://previews.dropbox.com/p/thumb/ACzKADVwfalhSOeQqBA5Poe5Rya6310bGnjofRl05QGOb3Gf6MlaDfmHU9OcnXgA8rY6Cv9HfNZTxeyQcoNXLsp72FvW19IeDfMlJm6yfcSGa776MiyXhGJdXgJIz76mLkNRYz0w-Amy85j8Juf_aK52FaDPMLJZDcybrDUTqPO44k1UVKouzFn1yzXbA9rGfWbi76NKHsTTUm-UoZFsHxq_78qYvm1fF84IotbpDzt2iGLbLOlKh4YyRJMF8PkXR6y56MCQveOXzkVkvME5kcNA1rx6cNjHYRdE7oZA3qXjkscR_kpd8MhzNmXgj-TIv5c/p.jpeg',
      logo: 'https://previews.dropbox.com/p/thumb/ACw6MJCeeht1WSUA1OettefHKQ7q2elNzZsM2GLudtiNsgmJtxtWWeC0cqGdywf-64Zet-yhR0xJnOyFy_eNhLlbT6otgjy_dCbegVhIyYo8oDIZcXwzYcXhnqF95Ey-UswpxDRck6e8yxvd898y2vmsozR8p1rZIu6-AmXI8SHxiYhYjYGQo7h_7Afi5n8as42qEGiuBgsyl3-MYQY1t8IzOXbzHLRAvPXbrmw6OY2eweWgER86rihMC0fNaFD_cBTUZZcpFXTznbSb8q4M03eDEKbLEv3WvKGuH-UNpl08xdohJyzOYhTtuVjMrbWf6hE/p.png',
      desc: 'Conta a história de Haruo Yaguchi, um garoto apaixonado por jogos de fliperama, que encontra a rica Akira Oono, que é sua colega de classe e uma excelente jogadora.',
      genres: 'Romance | Comédia',
      age: 10
    },
    {
      title: 'Dan Da Dan',
      image: 'https://images4.alphacoders.com/138/1386897.jpg',
      logo: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e3a60735-4599-40e1-abbd-4755f199e355/diaeah8-7fdf1e60-e0bc-4bd8-827e-d0b246befeb5.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2UzYTYwNzM1LTQ1OTktNDBlMS1hYmJkLTQ3NTVmMTk5ZTM1NVwvZGlhZWFoOC03ZmRmMWU2MC1lMGJjLTRiZDgtODI3ZS1kMGIyNDZiZWZlYjUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.EZpQIIqn4k6g7r9snB6ZA9DrcJQ08f5ol_aq7WpK7X4',
      desc: 'Conta a história de Momo Ayase, uma estudante que acredita em fantasmas, e Ken Takakura (Okarun), que acredita em alienígenas. Eles decidem provar a validade de suas crenças, entrando em aventuras sobrenaturais que os levarão a enfrentar perigos e a questionar suas próprias crenças.',
      genres: 'Sobrenatural | Comédia',
      age: 16
    }
  ];


  // Intervalo de troca de slide automática

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => { // Roda o código quando o componente carregar
    const interval = setInterval(() => { // Cria uma função que vai ser executada a cada 5000ms
      setCurrentSlide(prev => {
        const next = (prev + 1) % heroImage.length;
        
        const radio = document.getElementById(`radio${next + 1}`);
        if (radio) radio.checked = true;

        return next;
      });
    }, 5000); // troca a cada 5 segundos

  return () => clearInterval(interval);
  }, []); // Array de dependências vazio: executa apenas uma vez ao montar o componente, ou seja, o componente é configurado uma unica vez
  
  const navigate = useNavigate(); 
  // Hook do React Router para navegar programaticamente entre páginas

  const handleClick = (anime) => {
    navigate(`/anime/${encodeURIComponent(anime.title)}`, { state: { anime } });
    // Navega para a rota /anime/título-do-anime, codificando o título na URL
    // Passa o objeto 'anime' como estado para a próxima página (pode ser acessado com useLocation)
    // Se acessar diretamente /anime/HI%20Score%20Girl, a página apenas carrega o título,
    // pois o resto dos dados do anime são passados quando o usuário clica no botão. (useNavigate com state).
  };


  return (
    <main>
      {/* Div Slider */}
      <div className='slider'>

        {/* Radio Buttons */}
        <input type="radio" name="radio-btn" id="radio1"/>
        <input type="radio" name="radio-btn" id="radio2"/>
        <input type="radio" name="radio-btn" id="radio3"/>
        <input type="radio" name="radio-btn" id="radio4"/>
        {/* Fim Radio Buttons */}



        {/* Slide images */}
        <div className='slides'>
          {heroImage.map((anime, index) => (
          <div className="slide-image" key={index}>  
              <div className="hero-image"> 
                <img src={anime.image} alt={anime.title} />
              </div>

          
              <div 
              className="hero-logo"
              onClick={() => {
                // Encontra o anime correspondente na lista recommended_animes
                const matchedAnime = recommended_animes.find(a => a.title === anime.title) || anime;
                navigate(`/anime/${encodeURIComponent(matchedAnime.title)}`, {state: {anime: matchedAnime}});
              }}>
                <img src={anime.logo} alt= {anime.title} />
              </div>


              <div className="anime-desc">
                <h5 className={`age age-${anime.age}`}>{anime.age}</h5>
                <h5 className='genre'>• {anime.genres}</h5>
                <h5>{anime.desc}</h5>

                
               <button
                  className='watch-button'
                  onClick={() => {
                    const matchedAnime = recommended_animes.find(a => a.title === anime.title) || anime;
                    navigate(`/anime/${encodeURIComponent(matchedAnime.title)}`, { state: { anime: matchedAnime } });
                  }}
                >
                  ▷ COMEÇAR A ASSISTIR
                </button>
              </div>


          </div>
          ))}
        </div>
        {/* Fim Slide images*/}



        {/* Navigation auto */}
        <div className="navigation-auto"> 
          <div className="auto-btn1"></div>
          <div className="auto-btn2"></div>
          <div className="auto-btn3"></div>
          <div className="auto-btn4"></div>
        </div>
        {/* Fim Navigation auto */}

        

        <div className="manual-navigation">
          <label htmlFor="radio1" className='manual-btn'></label> {/*Cada <label> aponta para um input de rádio escondido via htmlFor="radioX" (equivalente a for="radioX" no HTML puro).*/}
          <label htmlFor="radio2" className='manual-btn'></label>
          <label htmlFor="radio3" className='manual-btn'></label>
          <label htmlFor="radio4" className='manual-btn'></label>
        </div>
        

      </div>
      {/* Fim Div Slider */}


      {/* Recommended Section */}
      <div class='recommended-section'>
          <div class="recommended-label">
            <h3 class="r-label-container">RECOMENDADOS</h3>
          </div>



          <div className="anime-list">
            {recommended_animes.map((anime, index) => (

              <div className='anime-card' key={index} onClick={() => navigate(`/anime/${encodeURIComponent(anime.title)}`, { state: { anime } })}>
                
                
                <img src={anime.image} alt={anime.title} className="anime-image" />
              

                
                <div className='anime-title'>

                  <h4>{anime.title}</h4>

                </div>

                <div className="audio">

                  <h4>{anime.audio}</h4>

                </div>


              </div>
            ))}
        </div>

      </div>
      {/* Fim Recommended Section */}


      {/* Releases Section */}
          <div className='releases-section'>
            <div className='releases-label'>
              <h3 className='rl-label-container'>ÚLTIMOS LANÇAMENTOS</h3>
            </div>

            
            {/* Os animes de lançamento não têm todas as informações, então é/foi possível ver como o site lida com informações ausentes.*/}
            <div className='releases-list'>

              {latest_animes.map((anime, index) => (


                <div className='rl-anime-card' key={index} onClick={() => navigate(`/anime/${encodeURIComponent(anime.title)}`, { state: { anime } })}>

                  <img src={anime.image} alt={anime.title} className='rl-anime-image'/>


                  <div className='anime-title' key={index}>

                    <h4>{anime.title}</h4>
                    
                  </div>



                  <div className="audio">

                    <h4>{anime.audio}</h4>

                  </div>

                </div>
              ))}
            </div>

          </div>
      {/* Fim Releases Section */}

    </main>
  );
}

export default body