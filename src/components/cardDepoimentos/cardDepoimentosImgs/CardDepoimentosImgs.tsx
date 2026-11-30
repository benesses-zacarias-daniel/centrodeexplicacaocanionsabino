import style from "../Depoimentos.module.css"
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";

interface CardDepImgs {
    id: number;
    disciplina: string;
    nome: string;
    data: string;
    srcDep: string;
    altDep: string;
    nota: number;
}

interface CardDepoimentosImgsProps {
    depoimentos: CardDepImgs[]
}

const CardDepoimentosImgs = ({ depoimentos }: CardDepoimentosImgsProps) => {
    return (
        <ContainerSection id={"sessaoDepoimentos"} className={style.sessaoDepoimentos} onClick={() => { }}>
            <div className={style.minInfoDeps}>
                <h3>Nossos Depoimentos</h3>
                <p>Conheça os depoimentos dos nossos estudante</p>
            </div>
            <ContainerDiv id={"containerDepsGeral"} className={style.containerDepsGeral} onClick={() => { }}>
                {
                    depoimentos?.map((dep) => {
                        return (
                            <ContainerDiv key={dep.id} id={"containerContSessaoImgs"} className={style.containerContSessaoImgs} onClick={() => { }}>
                                <h3 className={style.tituloDisc}>
                                    {dep?.disciplina}
                                </h3>
                                <h3 className={style.nomeAno}>
                                    <div className={style.nome}>
                                        {dep?.nome}
                                    </div>
                                    <div className={style.ano}>
                                        {dep?.data}
                                    </div>
                                </h3>
                                <div className={style.areaImgDep}>
                                    <Img src={dep?.srcDep} alt={dep?.altDep} className="imgDepProva" />
                                    <h3 className={style.notaTeste}>
                                        <p className={style.nota}>
                                            {dep.nota}
                                        </p>
                                        /20
                                    </h3>
                                </div>
                            </ContainerDiv>
                        )
                    })
                }
            </ContainerDiv>
        </ContainerSection>
    )
}

export default CardDepoimentosImgs;