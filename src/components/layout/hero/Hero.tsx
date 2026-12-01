import style from "./Hero.module.css"
import Button from "../../button/Button";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import LogoHero from "../../../assets/logo/logoCS2.png"
import scrollConteudo from "../../../utils/scrollConteudo";


const Hero = () => {
    return (
        <ContainerSection className={style.containerHero} id={"containerHero"} onClick={() => { }}>
            <ContainerDiv className={style.conteudoHero} id={"conteudoHero"} onClick={() => { }}>
                <div className={style.focoNomeHero}>
                    <div className={style.focoCor}>
                        Cânion Sabino
                    </div>
                    <div className={style.ponto}></div>
                    <div className={style.focoCor}>Centro de Explicação</div>
                </div>
                <div className={style.areaTituloDesc}>
                    <h2>
                        O caminho certo para dominar os seus estudos.
                    </h2>
                    <div className={style.areaDescHero}>
                        <p>Explicações organizadas, reforço escolar e preparação para exames com acompanhamento próximo e clareza em cada conteúdo.</p>
                    </div>
                </div>
                <div className={style.areaInsHor}>
                    <Button children={"Fazer Inscrição"} onClick={() => { scrollConteudo("contaienrInsc") }} className={style.btnInsHor} type={"button"} />
                    <Button children={"Ver Horários"} onClick={() => { scrollConteudo("containerHorario") }} className={style.btnHor} type={"button"} />
                </div>
                <div className={style.areaLogo}>
                    <Img src={LogoHero} alt={"Logo da CS"} className={style.logoHero} />
                </div>
            </ContainerDiv>
        </ContainerSection>
    )
}


export default Hero;