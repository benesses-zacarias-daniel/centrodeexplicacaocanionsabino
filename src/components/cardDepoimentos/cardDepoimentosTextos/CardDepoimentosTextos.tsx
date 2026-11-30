import style from "../Depoimentos.module.css"
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";

interface CardDepsTextos {
    id: number;
    nome: string;
    srcDep: string;
    altDep: string;
    depoimento: string;
}

interface CardDepoimentosTextosProps {
    depoimentos: CardDepsTextos[]
}

const CardDepoimentosTextos = ({ depoimentos }: CardDepoimentosTextosProps) => {

    return (
        <ContainerSection id={"sessaoDepoimentos"} className={style.sessaoDepoimentos} onClick={() => { }}>
            <div className={style.minInfoDeps}>
                <h3>Nossos Depoimentos</h3>
                <p>Conheça os depoimentos dos nossos estudante</p>
            </div>
            <ContainerDiv id={"containerDepsGeral"} className={style.containerDepsGeral} onClick={() => { }}>
                {
                    depoimentos.map((dep) => {
                        return (
                            <ContainerDiv key={dep.id} id={"containerContSessaoTextos"} className={style.containerContSessaoTextos} onClick={() => { }}>
                                <h4>
                                    Depoimento
                                </h4>
                                <div className={style.areaImg}>
                                    <Img src={dep?.srcDep} alt={dep?.altDep} className={style.imgDepProva} />
                                </div>
                                <h3 className={style.nomeTexto}>
                                    {dep?.nome}
                                </h3>
                                <div className={style.dep}>
                                    {dep?.depoimento}
                                </div>
                            </ContainerDiv>
                        )
                    })
                }
            </ContainerDiv>
        </ContainerSection>
    )
}

export default CardDepoimentosTextos;