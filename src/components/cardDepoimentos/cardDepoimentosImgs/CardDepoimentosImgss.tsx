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
        <ContainerSection id={"sessaoDepoimentosImgs"} className={"sessaoDepoimentosImgs"} onClick={() => { }}>
            {
                depoimentos?.map((dep) => {
                    return (
                        <ContainerDiv id={"containerContSessaoImgs"} className={"containerContSessaoImgs"} onClick={() => { }}>
                            <div className={"areaNomeDisc"}>
                                <div className={"tituloDisc"}>
                                    {dep?.disciplina}
                                </div>
                                <div className={"nomeAno"}>
                                    <div className="nome">
                                        {dep?.nome}
                                    </div>
                                    <div className="ano">
                                        {dep?.data}
                                    </div>
                                </div>
                            </div>
                            <div className="areaImgDep">
                                <Img src={dep?.srcDep} alt={dep?.altDep} className="imgDepProva" />
                                <h6>
                                    <p className={"nota"}>
                                        {dep.nota}
                                    </p>
                                    / 20
                                </h6>
                            </div>
                        </ContainerDiv>
                    )
                })
            }
        </ContainerSection>
    )
}

export default CardDepoimentosImgs;