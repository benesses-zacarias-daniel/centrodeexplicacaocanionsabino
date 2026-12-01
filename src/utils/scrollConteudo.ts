const scrollConteudo = (id: string) => {
    const coteudo = document.getElementById(id);
    console.log("Chegou");


    coteudo?.scrollIntoView({ behavior: "smooth", block: "start" });
}


export default scrollConteudo;