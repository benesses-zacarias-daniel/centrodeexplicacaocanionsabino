import style from "./UserLayout.module.css"
import ContainerDiv from "../../components/common/containerDiv/ContainerDiv";
import Header from "../../components/layout/header/Header";
import Hero from "../../components/layout/hero/Hero";
import CardDisciplinas from "../../components/cardDisciplinas/CardDisciplinas";
import Footer from "../../components/layout/footer/Footer";
import CardHorario from "../../components/cardHorario/CardHorario";
//Dados
import Disciplinas from "../../data/Disciplinas.json";
import Hararios from "../../data/Horarios.json";
import CardInscricao from "../../components/cardInsc/CardInscricao";


const UserLayout = () => {

    return (
        <ContainerDiv className={style.containerUserLayout} id={"containerUserLayout"} onClick={() => { }}>
            <Header />
            <ContainerDiv className={style.containerUserCont} id={"containerUserCont"} onClick={() => { }}>
                <Hero />
                <CardDisciplinas infoDisciplinas={Disciplinas} />
                <CardHorario infoHorarios={Hararios[0]} />
                <CardInscricao />
                <Footer />
            </ContainerDiv>
        </ContainerDiv>
    )
}

export default UserLayout;