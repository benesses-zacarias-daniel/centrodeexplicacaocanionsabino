import style from "./CardInscricao.module.css";
import { useState } from "react";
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
import Select from "../form/select/Select";
import InputCheck from "../form/inputCheck/InputCheck";

interface DadosInsc {
    nome: string;
    contacto: string;
    classe: string;
    disciplinas: string[];
    periodo: string;
    texto: string;
}

const CardInscricao = () => {
    const [dadosInsc, setDadosInsc] = useState<DadosInsc>({ "nome": "", "contacto": "", "classe": "eb", "disciplinas": [""], "periodo": "man", "texto": "" });
    const [textoOps, setTextoOps] = useState({ "periodo": "", "classe": "" })
    const onChangeNome = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = evt.target;
        setDadosInsc((prenv) => ({ ...prenv, "nome": value }));
    }

    const onChangeContacto = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = evt.target;
        setDadosInsc((prenv) => ({ ...prenv, "contacto": value }));
    }

    const onChangeClasse = (evt: React.ChangeEvent<HTMLSelectElement>) => {
        const textoSelect = evt?.target?.selectedOptions[0]?.text ?? "";
        const { value } = evt?.target

        setDadosInsc((prenv) => ({ ...prenv, "classe": value }));

        setTextoOps((textos) => {
            return { ...textos, "classe": textoSelect }
        });

        console.log(textoSelect);

        console.log(textoOps);
    }

    const filtrarDisciplina = (id: number) => {
        const discip = Inscricao?.discipliaPrincipal.filter((discip) => discip.id === id);
        return discip[0];
    }

    const onChangeDisciplinas = (disciplina: string, evt: React.ChangeEvent<HTMLInputElement>) => {
        const { checked } = evt.target;
        setDadosInsc(
            (prenv) => ({ ...prenv, disciplinas: checked ? [...prenv.disciplinas, disciplina] : prenv.disciplinas.filter((disc) => disc !== disciplina) })
        );
    }

    const onChangePeridodo = (evt: React.ChangeEvent<HTMLSelectElement>) => {
        const textoSelect = evt?.target?.selectedOptions[0]?.text ?? "";
        const { value } = evt?.target

        setDadosInsc((prenv) => ({ ...prenv, "periodo": value }));

        setTextoOps((textos) => {
            return { ...textos, "periodo": textoSelect }
        });
        console.log(textoOps);
    }

    const onChangeTexto = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { value } = evt.target;
        setDadosInsc((prenv) => ({ ...prenv, "texto": value }));
    }

    const mensagem = () => {

        const num = "258 84 366 7456";
        let discs = "";
        const disciplina = dadosInsc?.disciplinas?.slice(1);

        disciplina.map((disc, pos) => {
            if (pos < disciplina?.length - 1) {
                discs += disc + ", "
            } else {
                discs += disc
            }
        });

        const mens = `Olá, tudo bem? Meu nome é ${dadosInsc.nome}! Gostria de inscrever-me pra ter aulas de ${discs}. No período da ${textoOps?.periodo}, do nível ${textoOps?.classe}. 
        Nota: 
        Meu número é ${dadosInsc.contacto}
        ${dadosInsc.texto}`

        return { "url": `https://wa.me/${num}?text=${mens}` }
    }

    const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault();

        const { url } = mensagem();
        window.open(url, "_blank", "nooper,noreferrer");
        limparCampos();
    };

    const limparCampos = () => {
        setDadosInsc({ "nome": "", "contacto": "", "classe": "eb", "disciplinas": [""], "periodo": "Manhã", "texto": "" })
    }

    return (
        <ContainerDiv id="contaienrInsc" className={style.contaienrInsc} onClick={() => { }} >
            <div className={style.tituloInsc}>
                <h2>{Inscricao?.titulo}</h2>
            </div>
            <div className={style.info}>
                {Inscricao?.minInfo}
            </div>
            <ContainerSection id={""} onClick={() => { }} className={style.containerContInsc}>
                <ContainerForm className={style.areaFormInsc} onSubmit={(evt) => { onSubmit(evt) }}>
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
                                <InputNormal type={"text"} placeholder={Inscricao?.inputs[0]?.placeholder} className={""} value={dadosInsc?.nome} id={Inscricao?.inputs[0]?.id.toString()} onChange={(evt) => {
                                    onChangeNome(evt)
                                }} onInput={(evt) => {
                                    evt.currentTarget.setCustomValidity("");
                                }} onInvalid={(evt) => {
                                    if (evt.currentTarget.validity.valueMissing) {
                                        evt.currentTarget.setCustomValidity("Preencha o seu nome completo")
                                    } else if (evt.currentTarget.validity.tooShort) {
                                        evt.currentTarget.setCustomValidity("O nome deve ter pelo menus 10 caracteres!")
                                    }
                                }} />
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
                                <InputNormal type={"phone"} placeholder={Inscricao?.inputs[1]?.placeholder} className={""} value={dadosInsc?.contacto} id={Inscricao?.inputs[1]?.id.toString()} onChange={(evt) => {
                                    onChangeContacto(evt);
                                }} onInput={(evt) => {
                                    evt.currentTarget.setCustomValidity("");
                                }} onInvalid={(evt) => {
                                    if (evt.currentTarget.validity.valueMissing) {
                                        evt.currentTarget.setCustomValidity("Preencha o número de telefone")
                                    } else if (evt.currentTarget.validity.tooShort) {
                                        evt.currentTarget.setCustomValidity("o número deve ter no mínimo 9 digitos!")
                                    }
                                }} />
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
                            <Select name={"classes"} id={"classes"} value={dadosInsc?.classe} opcoes={Inscricao?.classes} onChange={(evt) => {
                                onChangeClasse(evt);
                            }} />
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
                                <InputCheck onInvalid={(evt) => { }} discip={Inscricao?.discipliaPrincipal} onChange={(id, evt) => {
                                    const discip = filtrarDisciplina(id);
                                    onChangeDisciplinas(discip.label, evt);

                                }} />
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
                            <Select id={"periodo"} name={"periodo"} opcoes={Inscricao?.periodo} value={dadosInsc?.periodo} onChange={(evt) => {
                                onChangePeridodo(evt);
                            }} />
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
                            <Textarea placeholder={Inscricao?.textarea?.placeholder} className={style.campoInscMens} id={"mens"} value={dadosInsc?.texto} onChange={(evt) => {
                                onChangeTexto(evt);
                            }} />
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