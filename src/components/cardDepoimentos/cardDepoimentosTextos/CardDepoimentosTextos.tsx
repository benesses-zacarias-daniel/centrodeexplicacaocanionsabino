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
        <ContainerSection id={"sessaoDepoimentosTextos"} className={"sessaoDepoimentosTextos"} onClick={() => { }}>
            {
                depoimentos.map((dep) => {
                    return (
                        <ContainerDiv id={"containerContSessaoTextos"} className={"containerContSessaoTextos"} onClick={() => { }}>
                            <div className={"tituloDisc"}>
                                Depoimento
                            </div>
                            <div className="areaImg">
                                <Img src={dep?.srcDep} alt={dep?.altDep} className="imgDepProva" />
                            </div>
                            <div className="nomeTexto">
                                {dep?.nome}
                            </div>
                            <div className="dep">
                                {dep?.depoimento}
                            </div>
                        </ContainerDiv>
                    )
                })
            }
        </ContainerSection>
    )
}

export default CardDepoimentosTextos;