import style from "./CardInscricao.module.css";
import { useEffect, useState } from "react";
import Button from "../button/Button";
import ContainerDiv from "../common/containerDiv/ContainerDiv";
import ContainerForm from "../common/containerForm/ContainerForm";
import InputNormal from "../form/inputNomal/InputNormal";
import Textarea from "../form/textarea/Textarea";
import ContainerSection from "../common/containerSect/ContainerSection";
import Inscricao from "../../data/Inscricao.json";
import Img from "../img/Img";
import GPS from "../../assets/icons/gps.svg";
import Chamada from "../../assets/icons/chamadaDif.svg";

const CardInscricao = () => {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [textarea, setTextarea] = useState("");
    const [contacto, setContacto] = useState("");

    //Funções
    const onChangeNome = () => {
        setNome("")
    };

    const onChangeEmail = () => {

        setEmail("")
    };

    const onChangeTextarea = () => {
        setTextarea("");
    };

    const onChangeContacto = () => {
        setContacto("");
    };

    const onSubmit = async () => {
        // const dadosMens = {
        //     "nome": nome,
        //     "telefone": contacto,
        //     "email": email,
        //     "lida": false,
        //     "mens": textarea
        // }
    };

    const limparCampos = () => {
        setNome("");
        setEmail("");
        setContacto("");
        setTextarea("");
    }
    //Funções de Controle dos Inputs
    const onInvalid = () => {
    };

    const onInput = () => {
    };

    useEffect(() => {
        onChangeNome()
        onChangeEmail()
        onChangeTextarea()
        onChangeContacto()
        onSubmit()
        limparCampos()
        onInvalid()
        onInput()
        console.log(email + contacto);
    }, []);

    return (
        <ContainerDiv id="contaienrInsc" className={style.contaienrInsc} onClick={() => { }} >
            <div className={style.tituloInsc}>
                <h2>{Inscricao?.titulo}</h2>
            </div>
            <div className={style.info}>
                {Inscricao?.minInfo}
            </div>
            <ContainerSection id={""} onClick={() => { }} className={style.containerContInsc}>
                <ContainerForm className={style.areaFormInsc} onSubmit={() => { }}>
                    <div className={style.areaPreencher}>
                        <div className={style.areaInputs}>
                            <div className={style.labelInput}>
                                <label htmlFor={Inscricao?.inputs[0]?.id.toString()}>
                                    <h5>
                                        {Inscricao?.inputs[0]?.label}
                                    </h5>
                                </label>
                            </div>
                            <div className={style.input}>
                                <InputNormal type={"text"} placeholder={Inscricao?.inputs[0]?.placeholder} className={""} value={nome} id={Inscricao?.inputs[0]?.id.toString()} onChange={() => { }} onInput={() => { }} onInvalid={() => { }} />
                            </div>
                        </div>
                        <div className={style.areaInputs}>
                            <div className={style.labelInput}>
                                <label htmlFor={Inscricao?.inputs[1]?.id.toString()}>
                                    <h5>
                                        {Inscricao?.inputs[1]?.label}
                                    </h5>
                                </label>
                            </div>
                            <div className={style.input}>
                                <InputNormal type={"phone"} placeholder={Inscricao?.inputs[1]?.placeholder} className={""} value={nome} id={Inscricao?.inputs[1]?.id.toString()} onChange={() => { }} onInput={() => { }} onInvalid={() => { }} />
                            </div>
                        </div>
                        <div className={style.selectClPe}>
                            <div className={style.labelInput}>
                                <label htmlFor={"classes"}>
                                    <h5>
                                        Nível Académico
                                    </h5>
                                </label>
                            </div>
                            <select name={"classes"} id={"classes"} className={style.select} onChange={() => {
                            }}>
                                {Inscricao?.classes?.map((cat) => {
                                    return (
                                        <option key={cat.id} value={cat?.value} className={style.opcao} onClick={() => {
                                        }}>{cat?.cat}</option>
                                    )
                                })}
                            </select>
                        </div>
                        <div className={style.areaInputs}>
                            <div className={style.labelInput}>
                                <label htmlFor={"mat_1"}>
                                    <h5>
                                        Disciplina (s)
                                    </h5>
                                </label>
                            </div>
                            {
                                Inscricao?.discipliaPrincipal?.map((discip, pos) => {
                                    return (

                                        <div key={discip.id + pos} className={style.areaInputsDiscip}>
                                            <input type={"checkbox"} className={style.inputDiscip} id={`${discip.value}_${discip.id}`} value={discip.value} />
                                            <label htmlFor={`${discip.value}_${discip.id}`}>
                                                {discip.label}
                                            </label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className={style.selectClPe}>
                            <div className={style.labelInput}>
                                <label htmlFor={"periodo"}>
                                    <h5>
                                        Período Preferido
                                    </h5>
                                </label>
                            </div>
                            <select name={"periodo"} id={"periodo"} className={style.select} onChange={() => {
                            }}>
                                {Inscricao?.periodo?.map((periodo) => {
                                    return (
                                        <option key={periodo?.id} value={periodo?.value} className={style.opcao} onClick={() => {
                                        }}>{periodo?.cat}</option>
                                    )
                                })}
                            </select>
                        </div>
                        <div className={style.areaInputs}>
                            <div className={style.labelInput}>
                                <label htmlFor={Inscricao?.inputs[1]?.id.toString()}>
                                    <h5>
                                        Localização
                                    </h5>
                                </label>
                            </div>
                            <div className={style.inputLoc}>
                                <Img src={GPS} alt={"Ícone de GPS"} />
                                <p>Fina Clínica, Rua dos Coqueiros</p>
                            </div>
                            <div className={style.inputLoc}>
                                <Img src={GPS} alt={"Ícone de GPS"} />
                                <p>Marrere, Próx. do Merc. 3 Caminhos</p>
                            </div>
                        </div>
                        <div className={style.areaInputs}>
                            <div className={style.labelInput}>
                                <label htmlFor={Inscricao?.inputs[1]?.id.toString()}>
                                    <h5>
                                        Contactos
                                    </h5>
                                </label>
                            </div>
                            <div className={style.inputLoc}>
                                <Img src={Chamada} alt={"Ícone de Chamada"} />
                                <p>84 366 7456</p>
                            </div>
                            <div className={style.inputLoc}>
                                <Img src={Chamada} alt={"Ícone de Chamada"} />
                                <p>87 726 7456</p>
                            </div>
                        </div>
                    </div>
                    <div className={style.areaInscMens}>
                        <div className={style.labelInput}>
                            <label htmlFor="mens">
                                <h5>
                                    {Inscricao?.textarea?.label}
                                </h5>
                            </label>
                        </div>
                        <div className={style.areaCampoInsc}>
                            <Textarea placeholder={Inscricao?.textarea?.placeholder} className={style.campoInscMens} id={"mens"} value={textarea} onChange={() => { }} />
                        </div>
                    </div>
                    <div className={style.alertaInsc}>Para confirmar a sua inscrição você precisa pagar uma taxa de inscrição. E enviando o comprovativo pelo WhatsApp!</div>
                    <div className={style.areaEnviarInsc}>
                        <Button className={style.btnInsEviar} type={"submit"} onClick={() => { }}>
                            <p>Enviar Incrição Pelo WhatsApp</p>
                        </Button>
                    </div>
                </ContainerForm>
            </ContainerSection>
        </ContainerDiv>
    )
}

export default CardInscricao;