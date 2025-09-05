import React from 'react'
import { useParams, useLocation } from 'react-router-dom';
import styles from './AnimePageBody.module.css'; // Usei module.css porque quando estava tentando fazer o css dessa pagina estava conflitando com css de outras paginas

function AnimePageBody() {

  const { title } = useParams();    // Obtém o título do anime da URL (/anime/:title)
  const location = useLocation();   // Acesso ao estado passado via navigate
  const anime = location.state?.anime;  // Recupera o objeto 'anime' passado por estado (se existir)
  const episodes = Array.from({length: anime?.episodes || 0}, (_, i) => i + 1); // Gera um array de episódios baseado no número de episódios do anime (ex: [1, 2, 3, ...])

  // O site ainda não lida com titulos que não estão presente no dicionario,
  // então se acessar diretamente o site não verifica nada e gera apenas o título inserido no campo de URL. Outras informações ficam indisponíveis.

  return (
    <main className={styles.main}>


        {/* Anime Card */}
        <div className={styles.animeCard}>
            <img src={anime?.image} alt={anime?.title} />
            <div className={styles.sinopse}>
                <h2>SINOPSE</h2>
                <h4>{anime?.desc || 'Sem sinopse disponível.'}</h4>
            </div>
        </div>
        {/* Fim Anime Card */}


        {/* Anime Desc */}
        <div className={styles.animeDesc}>
            
            <h1>{anime?.title || title}</h1>
            
            <div className={styles.genDate}>
                <h4>{anime?.genre || 'Sem genêro disponível.'}</h4>
                <h4>{anime?.year}</h4>
            </div>
            
            <div className={styles.animeEPS}>
                {episodes.map((num) => (
                    <div className="episode" key={num}>
                        <button className={styles.buttonEP}> Episódio {num}</button>
                    </div>
                ))}
            </div>            
        
        </div>
        {/* Fim Anime Desc */}

    </main>
  )
}

export default AnimePageBody