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
        <ContainerSection id={"sessaoEquipa"} className={"sessaoEquipa"} onClick={() => { }}>
            <div>
                <h5>Posters Da Cânion Sabino </h5>
            </div>
            {
                cartaz?.map((cart) => {
                    const linkContactar = `https://wa.me/${num1}?text=${cart?.mensContactar}`;
                    return (
                        <ContainerDiv id={"containerContSessaoImgs"} className={"containerContSessaoImgs"} onClick={() => { }}>
                            <Img src={cart?.srcCart} alt={cart?.altCart} className="imgDepProva" />
                            <div className="areaImgEquipa">
                                <Button children={
                                    <a href={linkContactar}>
                                        Contactar
                                    </a>
                                } />
                            </div>
                        </ContainerDiv>
                    )
                })
            }
        </ContainerSection >
    )
}

export default CardCartaz;