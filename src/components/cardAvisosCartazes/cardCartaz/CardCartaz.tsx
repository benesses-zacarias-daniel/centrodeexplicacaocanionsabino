import style from "./CardCartaz.module.css";
import Button from "../../button/Button";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";


interface CardCart {
    id: number;
    srcCart: string;
    altCart: string;
    mensContactar: string;
}

interface CardCartazProps {
    cartaz: CardCart[]
}

const CardCartaz = ({ cartaz }: CardCartazProps) => {
    const num1 = "258 84 366 7456";

    return (
        <ContainerSection id={"containerCartaz"} className={style.containerCartaz} onClick={() => { }}>
            <div className={style.areaInfoCart}>
                <h5>Posters Da Cânion Sabino </h5>
                <p>Confira nossos Posters e saiba mais sobre nós</p>
            </div>
            <ContainerDiv id={"containerCartazCont"} className={style.containerCartazCont} onClick={() => { }}>
                {
                    cartaz?.map((cart) => {
                        const linkContactar = `https://wa.me/${num1}?text=${cart?.mensContactar}`;
                        return (
                            <ContainerDiv key={cart.id} id={"containerContSessaoImgs"} className={style.containerContSessaoImgs} onClick={() => { }}>
                                <Img src={cart?.srcCart} alt={cart?.altCart} className={style.imgDepProva} />
                                <Button className={style.btnContCart} children={
                                    <a href={linkContactar} className={style.linkContCart}>
                                        Contactar
                                    </a>
                                } />
                            </ContainerDiv>
                        )
                    })
                }
            </ContainerDiv>
        </ContainerSection >
    )
}

export default CardCartaz;