import style from "./Header.module.css"
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Logo from "../logo/Logo";
import LogoMarca from "../../../assets/logo/logoCS.png";
import Button from "../../button/Button";

const Header = () => {
    return (
        <header className={style.headerTopo}>

            <ContainerDiv id={"containerHeaderLogo"} className={style.containerHeaderLogo} onClick={() => { }}>
                <Logo LogoMarca={LogoMarca} className={style.marca} foco="Cânion" marca="Sabino" />
            </ContainerDiv>

            <ContainerDiv id={"areaInscricaoHeader"} className={style.areaInscricaoHeader} onClick={() => { }}>
                <Button children={"Inscrições"} className={style.btn_insc} onClick={() => { }} />
            </ContainerDiv>

        </header>
    )
}


export default Header;