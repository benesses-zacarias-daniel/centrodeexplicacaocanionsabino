import ContainerDiv from "../common/containerDiv/ContainerDiv";
import ContainerSection from "../common/containerSect/ContainerSection";
import Img from "../img/Img";


interface CardEquipa {
    id: number
    srcProf: string;
    altProf: string;
    nome: string;
    ifonSobre: string;
    areaDisc: string[]
}

interface CardEquipaProps {
    equipa: CardEquipa[]
}

const CardEquipa = ({ equipa }: CardEquipaProps) => {
    return (
        <ContainerSection id={"sessaoEquipa"} className={"sessaoEquipa"} onClick={() => { }}>
            <div>
                <h5>Nossa Equipa</h5>
            </div>
            {
                equipa?.map((infoEquipa) => {
                    return (
                        <ContainerDiv id={"containerContSessaoImgs"} className={"containerContSessaoImgs"} onClick={() => { }}>
                            <div className="areaImgEquipa">
                                <Img src={infoEquipa?.srcProf} alt={infoEquipa?.altProf} className="imgDepProva" />

                                <div className={"areaNomeDisc"}>
                                    <div className={"tituloDisc"}>
                                        {infoEquipa?.nome}
                                    </div>
                                    {
                                        infoEquipa?.areaDisc?.map((areaDisc, pos) => {
                                            return (
                                                <div key={pos} className={"areaDisc"}>
                                                    {areaDisc}
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </ContainerDiv>
                    )
                })
            }
        </ContainerSection>
    )
}

export default CardEquipa;