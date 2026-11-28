import style from "./CardAcesso.module.css";
import Button from "../button/Button";
import ContainerDiv from "../common/containerDiv/ContainerDiv";

const CardAcesso = () => {
    return (
        <ContainerDiv className={style.containerAcesso} id={"containerAcesso"} onClick={() => { }}>
            <Button children={"Disciplinas"} className={""} type={"button"} onClick={() => { }} />
            <Button children={"Horários"} className={""} type={"button"} onClick={() => { }} />
            <Button children={"Inscrição"} className={""} type={"button"} onClick={() => { }} />
        </ContainerDiv>
    )
}

export default CardAcesso;