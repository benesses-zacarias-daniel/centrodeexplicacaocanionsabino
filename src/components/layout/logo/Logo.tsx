import style from "./Logo.module.css";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";

interface LogoProps {
    LogoMarca: string;
    marca: string;
    foco: string;
    className: string;
}


const Logo = ({ LogoMarca, marca, foco, className = style.corNormal }: LogoProps) => {

    return (
        <ContainerDiv className={style.areaLogo}>
            <Img src={LogoMarca} alt={LogoMarca} className={style.iconeLogo} />
            <div className={style.areaMarca} >
                <div className={style.areaNome}>
                    <div className={style.area_foco}>
                        {foco}
                    </div>
                    <div className={className}>
                        {marca}
                    </div>
                </div>
                <div className={style.centroExp}>
                    Centro de Explicação
                </div>
            </div>
        </ContainerDiv >
    )
}

export default Logo;