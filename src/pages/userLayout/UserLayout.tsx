import style from "./UserLayout.module.css"
import ContainerDiv from "../../components/common/containerDiv/ContainerDiv";
import Header from "../../components/layout/header/Header";
import Hero from "../../components/layout/hero/Hero";
import CardDisciplinas from "../../components/cardDisciplinas/CardDisciplinas";
import Footer from "../../components/layout/footer/Footer";
import CardHorario from "../../components/cardHorario/CardHorario";
import CardInscricao from "../../components/cardInsc/CardInscricao";
import CardDepoimentosTextos from "../../components/cardDepoimentos/cardDepoimentosTextos/CardDepoimentosTextos";
import CardDepoimentosImgs from "../../components/cardDepoimentos/cardDepoimentosImgs/CardDepoimentosImgs";
import CardCartaz from "../../components/cardAvisosCartazes/cardCartaz/CardCartaz";
import CardAviso from "../../components/cardAvisosCartazes/cardAviso/CardAviso";
//Dados
import Disciplinas from "../../data/Disciplinas.json";
import Hararios from "../../data/Horarios.json";
import DepoimentosTexto from "../../data/DepoimentosTextos.json";
import DepoimentosImg from "../../data/DepoimentosImgs.json";
import Cartaz from "../../data/Cartaz.json";
import Avisos from "../../data/Avisos.json";
import Equipa from "../../data/EquipaCECS.json";
import CardEquipa from "../../components/cardEquipa/CardEquipa";

const UserLayout = () => {

    const depoimento = DepoimentosTexto.filter((dep) => dep.visivel === true);
    const depoimentoImgs = DepoimentosImg.filter((dep) => dep.visivel === true);
    const cartaz = Cartaz.filter((cart) => cart.visivel === true);
    const aviso = Avisos.filter((av) => av.visivel === true);
    const equipa = Equipa.filter((eq) => eq.visivel === true);

    return (
        <ContainerDiv className={style.containerUserLayout} id={"containerUserLayout"} onClick={() => { }}>
            <Header />
            <ContainerDiv className={style.containerUserCont} id={"containerUserCont"} onClick={() => { }}>
                <Hero />
                <CardDisciplinas infoDisciplinas={Disciplinas} />
                <CardHorario infoHorarios={Hararios[0]} />
                <CardInscricao />
                <CardDepoimentosTextos depoimentos={depoimento} />
                <CardDepoimentosImgs depoimentos={depoimentoImgs} />
                <CardAviso aviso={aviso} />
                <CardCartaz cartaz={cartaz} />
                <CardEquipa equipa={equipa} />
                <Footer />
            </ContainerDiv>
        </ContainerDiv>
    )
}

export default UserLayout;