import style from "./CardDisciplinas.module.css"
import ContainerDiv from "../common/containerDiv/ContainerDiv";
import ContainerSection from "../common/containerSect/ContainerSection";

interface Disciplinas {
    id: number;
    disciplina: string;
    minDesc: string;
}

interface InfoDisciplinas {
    id: number;
    titulo: string;
    minDesc?: string;
    disciplinas: Disciplinas[];
}

interface CardDisciplinasProds {
    infoDisciplinas: InfoDisciplinas[];

}


const CardDisciplinas = ({ infoDisciplinas }: CardDisciplinasProds) => {

    return (
        infoDisciplinas.map((disciplinas) => {
            return (
                <ContainerDiv key={disciplinas.id} id={"containerCardDisciplinas"} className={style.containerCardDisciplinas} onClick={() => { }}>
                    <ContainerSection id={"areaMinInfoCardDis"} className={style.areaMinInfoCardDis} onClick={() => { }}>
                        <div className={style.areaTituloMinInfo}>
                            <h2>
                                {disciplinas?.titulo}
                            </h2>
                            <div className={style.minInfo}>
                                <p>
                                    {disciplinas?.minDesc}
                                </p>
                            </div>
                        </div>
                        <ContainerSection id={"areaDisciplinas"} className={style.areaDisciplinas} onClick={() => { }}>
                            {disciplinas.disciplinas.map((discip) => {
                                return (
                                    <ContainerDiv key={discip.id} id={"containerDiscip"} className={style.containerDiscip} onClick={() => { }}>
                                        <h2>
                                            {discip?.disciplina}
                                        </h2>
                                        <div className={style.minInfoDisc}>
                                            <p>
                                                {discip?.minDesc}
                                            </p>
                                        </div>
                                    </ContainerDiv>
                                )
                            })}
                        </ContainerSection>
                    </ContainerSection>
                </ContainerDiv>
            )
        })
    )
}


export default CardDisciplinas;