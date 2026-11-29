import style from "./Footer.module.css";
import Autor from "../../autor/Autor";
import DadosAutor from "../../../data/DadosAutor.json";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import LogoMarca from "../../../assets/logo/logoCS.png"
import Logo from "../logo/Logo";
import CardAcesso from "../../cardAcesso/CardAcesso";

const Footer = () => {
    const linkEmail = `mailto:imperialelectronicoscontacto@gmail.com`;
    const mens = "Olá, tudo bem? Gostaria de saber mais sobre à Cânion Sabino!"
    const num1 = "258 84 366 7456";
    const linkWhatsApp1 = `https://wa.me/${num1}?text=${mens}`;
    const num2 = "258 87 726 7456";
    const linkWhatsApp2 = `https://wa.me/${num2}?text=${mens}`;

    return (
        <footer>
            <ContainerDiv className={style.area_info}>
                <div className={style.area_marca_nav}>
                    <div className={style.marca}>
                        <div className={style.desc_footer}>

                            <Logo LogoMarca={LogoMarca} marca={"Sabino"} foco={"Cânion"} className={style.corFora} />
                            <div className={style.desc_texto}>
                                Mais do que explicações, construímos bases sólidas para o seu futuro.
                            </div>
                        </div>
                        <div className={style.contacto}>
                            <h3 className={style.titulo_contacto}>Contactos:</h3>
                            <div className={style.area_numeros}>
                                <div className={style.numeros}><a href={linkWhatsApp2} className={style.link_footer_nav}>  <p>+258 84 975 4315</p></a></div>
                                <div className={style.numeros}><a href={linkWhatsApp1} className={style.link_footer_nav}>  <p>+258 87 000 6914</p></a></div>
                            </div>
                            <div className={style.email}>
                                <a href={linkEmail} className={style.link_footer_nav}>
                                    <p>
                                        centrodeexplicacaocanionsabinocontacto@gmail.com
                                    </p>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className={style.nav}>
                        <h3 className={style.titulo_nav}>
                            Acesso Rápido
                        </h3>
                        <CardAcesso />
                    </div>
                </div>
                <hr className={style.linha} />
                <Autor dadosAutor={DadosAutor} />
            </ContainerDiv>
        </footer>
    )
}


export default Footer;