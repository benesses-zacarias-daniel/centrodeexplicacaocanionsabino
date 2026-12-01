import style from "./Header.module.css"
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Logo from "../logo/Logo";
import LogoMarca from "../../../assets/logo/logoCS.png";
import Button from "../../button/Button";
import scrollConteudo from "../../../utils/scrollConteudo";

const Header = () => {
    return (
        <header className={style.headerTopo}>

            <ContainerDiv id={"containerHeaderLogo"} className={style.containerHeaderLogo} onClick={() => { }}>
                <Logo LogoMarca={LogoMarca} className={style.marca} foco="Cânion" marca="Sabino" />
            </ContainerDiv>

            <ContainerDiv id={"areaInscricaoHeader"} className={style.areaInscricaoHeader} onClick={() => { }}>
                <Button children={"Inscrições"} className={style.btn_insc} onClick={() => { scrollConteudo("contaienrInsc") }} />
            </ContainerDiv>

        </header>
    )
}


export default Header;