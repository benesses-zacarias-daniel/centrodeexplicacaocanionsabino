import style from "./Autor.module.css";

interface AutorProps {
    dadosAutor:
    {
        id: number,
        textos: string[],
        linkSobre: string,
        nomeAutor: string
    }
}

const Autor = ({ dadosAutor }: AutorProps) => {

    return (
        <div key={dadosAutor.id} className={style.areaAutor}>
            <div className={style.infoAutor}>
                {dadosAutor.textos[0]}
                <a href={dadosAutor.linkSobre} target="_blank" className={style.linkAutor}>{dadosAutor.nomeAutor}</a>
                {dadosAutor.textos[1]}
            </div>
        </div>
    );
}


export default Autor;