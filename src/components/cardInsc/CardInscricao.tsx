import style from "./CardInscricao.module.css";
import { useEffect, useState } from "react";
import Button from "../button/Button";
import ContainerDiv from "../common/containerDiv/ContainerDiv";
import ContainerForm from "../common/containerForm/ContainerForm";
import InputNormal from "../form/inputNomal/InputNormal";
import Textarea from "../form/textarea/Textarea";
import ContainerSection from "../common/containerSect/ContainerSection";

const CardInscricao = ({ }) => {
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
        const dadosMens = {
            "nome": nome,
            "telefone": contacto,
            "email": email,
            "lida": false,
            "mens": textarea
        }

        console.log(dadosMens);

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
    }, [])
    return (
        <ContainerDiv id="contaienrInsc" className={style.contaienrInsc} onClick={() => { }} >
            <ContainerSection id={""} onClick={() => { }} className={style.container_mens}>
                <div className={style.texto_info}>
                    <div className={style.titulo_mens}>
                        <h3>Área de Inscrição</h3>
                    </div>
                    <div className={style.info}>
                        Preencha os dados abiaxo para reservar vaga ou pedir informações sobre turmas ou horários.
                    </div>
                    <ContainerForm className={style.area_form_mens} onSubmit={() => { }}>
                        <div className={style.area_preencher}>
                            <div className={style.area_inputs}>
                                <div className={style.label_input}>
                                    <label htmlFor={""}></label>
                                </div>
                                <div className={style.input}>
                                    <InputNormal type={"text"} placeholder={""} className={style.campo_input} value={nome} id={""} onChange={() => { }} onInput={() => { }} onInvalid={() => { }} />
                                </div>
                            </div>
                            <div className={style.area_inputs}>
                                <div className={style.label_input}>
                                    <label htmlFor={""}>{""}</label>
                                </div>
                                <div className={style.input}>
                                    <InputNormal type={"text"} placeholder={""} className={style.campo_input} value={contacto} id={""} onChange={() => { }} onInput={() => { }} onInvalid={() => { }} />
                                </div>
                            </div>
                            <div className={style.area_inputs}>
                                <div className={style.label_input}>
                                    <label htmlFor={""}></label>
                                </div>
                                <div className={style.input}>
                                    <InputNormal type={"text"} placeholder={""} className={style.campo_input} id={""} value={email} onChange={() => { }} onInput={() => { }} onInvalid={() => { }} />
                                </div>
                            </div>
                        </div>
                        <div className={style.mensagem_preencher}>
                            <div className={style.label_input}>
                                <label htmlFor="mens"></label>
                            </div>
                            <div className={style.area_campo_mens}>
                                <Textarea placeholder={""} className={style.campo_mens} id={"mens"} value={textarea} onChange={() => { }} />
                            </div>
                        </div>
                        <div className={style.area_enviar_mens}>
                            <Button className={style.btn_mens} type={"submit"} onClick={() => { }}>
                                <p>Enviar Incrição Pelo WhatsApp</p>
                            </Button>
                        </div>
                    </ContainerForm>
                </div>
            </ContainerSection>
        </ContainerDiv>
    )
}

export default CardInscricao;