import style from "./CardAcesso.module.css";
import Button from "../button/Button";
import ContainerDiv from "../common/containerDiv/ContainerDiv";
import scrollConteudo from "../../utils/scrollConteudo";

const CardAcesso = () => {
    return (
        <ContainerDiv className={style.containerAcesso} id={"containerAcesso"} onClick={() => { }}>
            <Button children={"Disciplinas"} className={""} type={"button"} onClick={() => { scrollConteudo("containerCardDisciplinas") }} />
            <Button children={"Horários"} className={""} type={"button"} onClick={() => { scrollConteudo("containerHorario") }} />
            <Button children={"Inscrição"} className={""} type={"button"} onClick={() => { scrollConteudo("contaienrInsc") }} />
            <Button children={"Cartaz"} className={""} type={"button"} onClick={() => { scrollConteudo("containerCartaz") }} />
            <Button children={"Avisos"} className={""} type={"button"} onClick={() => { scrollConteudo("contaienrAvisos") }} />
            <Button children={"Depoimentos"} className={""} type={"button"} onClick={() => { scrollConteudo("sessaoDepoimentos") }} />
        </ContainerDiv>
    )
}

export default CardAcesso;