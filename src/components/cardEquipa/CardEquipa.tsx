import style from "./CardEquipa.module.css";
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
        <ContainerSection id={"sessaoEquipa"} className={style.sessaoEquipa} onClick={() => { }}>
            <div className={style.areaInfoCorpDc}>
                <h5>Nossa Equipa</h5>
                <p>Conheça o Corpo docente da Cânion Sabino</p>
            </div>
            <ContainerDiv id={"containerEqCont"} onClick={() => { }} className={style.containerEqCont}>
                {
                    equipa?.map((infoEquipa) => {
                        return (
                            <ContainerDiv key={infoEquipa.id} id={"containerContSessaoImgs"} className={style.containerContSessaoImgs} onClick={() => { }}>
                                <div className={style.areaImgEquipa}>
                                    <Img src={infoEquipa?.srcProf} alt={infoEquipa?.altProf} className={style.imgDepProva} />
                                    <div className={style.areaNomeDisc}>
                                        <div className={style.nomeProf}>
                                            {infoEquipa?.nome}
                                        </div>
                                        <div className={style.areaDiscips}>
                                            {
                                                infoEquipa?.areaDisc?.map((areaDisc, pos) => {
                                                    return (
                                                        <div key={pos} className={style.areaDisc}>
                                                            <p>
                                                                {areaDisc}
                                                            </p>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </div>
                                    </div>
                                </div>
                                <div className={style.areaInfoSobre}>
                                    <h3>Sobre Mim</h3>
                                    <p>
                                        {infoEquipa?.ifonSobre}
                                    </p>
                                </div>
                            </ContainerDiv>
                        )
                    })
                }
            </ContainerDiv>
        </ContainerSection>
    )
}

export default CardEquipa;