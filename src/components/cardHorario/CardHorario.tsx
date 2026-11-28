import style from "./CardHorario.module.css";
import ContainerDiv from "../common/containerDiv/ContainerDiv";
import ContainerSection from "../common/containerSect/ContainerSection";

interface InfosHorarios {
    id: number;
    periodo: string;
    dias: string;
    hora: string;
    info: string;
}

interface Info {
    id: number;
    titulo: string;
    minInfo: string;
    infoAds: InfosHorarios[];
}

interface InfoHorarios {
    infoHorarios: Info;
}

const CardHorario = ({ infoHorarios }: InfoHorarios) => {

    return (
        <ContainerDiv id={"containerHorario"} className={style.containerHorario} onClick={() => { }}>
            <ContainerSection id={"containerMinInfo"} className={style.containerMinInfo} onClick={() => { }}>
                <div className={style.tituloHor}>
                    <h2>
                        {infoHorarios?.titulo}
                    </h2>
                </div>
                <div className={style.minInfoHor}>
                    <p>
                        {infoHorarios?.minInfo}
                    </p>
                </div>
            </ContainerSection>
            <ContainerSection id={"containerHors"} className={style.containerHors} onClick={() => { }}>
                {
                    infoHorarios?.infoAds?.map((infos) => {
                        return (
                            <div key={infos?.id} className={style.cardHors}>
                                <div className={style.areaPeriodo}>
                                    <h3>
                                        {infos?.periodo}
                                    </h3>
                                </div>
                                <div className={style.areaDias}>
                                    {infos?.dias}
                                </div>
                                <div className={style.areaHora}>
                                    <p>
                                        {infos?.hora}
                                    </p>
                                </div>
                                <div className={style.areaInfo}>
                                    {infos?.info}
                                </div>
                            </div>
                        )
                    })
                }
            </ContainerSection>
        </ContainerDiv>
    )
}


export default CardHorario;