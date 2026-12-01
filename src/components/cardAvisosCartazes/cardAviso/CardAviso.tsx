import style from "./CardAviso.module.css";
import Button from "../../button/Button";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";

interface CardAv {
    id: number;
    tituloAv: string;
    textoAv: string;
    mensConAviso: string;
    textoBtn: string;
}

interface CardAvisoProps {
    aviso: CardAv[];
}

const CardAviso = ({ aviso }: CardAvisoProps) => {

    const num = "258 84 366 7456";

    return (
        <ContainerSection id={"contaienrAvisos"} className={style.contaienrAvisos} onClick={() => { }}>
            <ContainerDiv id={"areaInfoAv"} className={style.areaInfoAv} onClick={() => { }}>
                <h5>Avisos</h5>
                <p>Confira nossos avisos e informações importantes e habilite-se a ganhar descontos!</p>
            </ContainerDiv>
            <ContainerDiv id={"containerContAv"} onClick={() => { }} className={style.containerContAv}
                children={
                    aviso.map((aviso) => {
                        const linkContactar = `https://wa.me/${num}?text=${aviso?.mensConAviso}`;
                        return (
                            <ContainerDiv key={aviso.id} id={"cardAviso"} className={style.cardAviso} onClick={() => { }}>
                                <h3 className={style.tituloAviso}>
                                    {aviso?.tituloAv}
                                </h3>
                                <p className={style.textoAviso}>
                                    {aviso?.textoAv}
                                </p>

                                <Button className={style.btnLinkCont} children={
                                    <a href={linkContactar} className={style.linkCont} target={"_blank"}>
                                        {aviso?.textoBtn}
                                    </a>
                                } />
                            </ContainerDiv>
                        )
                    })
                } />
        </ContainerSection>
    )
}


export default CardAviso;