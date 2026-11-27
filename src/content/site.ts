import foto1 from "@/assets/profissional-1.webp";
import foto2 from "@/assets/profissional-2.jpeg";
import foto3 from "@/assets/profissional-3.jpeg";
import foto4 from "@/assets/profissional-4.jpeg";
import foto5 from "@/assets/profissional-5.jpeg";
// Conteúdo do site em um só lugar para facilitar alterações.
export const site = {
  name: "Instituto Brunet Odontologia",
  nav: [
    { label: "O cuidado", href: "#cuidado" },
    { label: "Tratamentos", href: "#tratamentos" },
    { label: "Profissionais", href: "#profissionais" },
    { label: "Contato", href: "#contato" },
  ],
  navCta: "Agendar avaliação",
  hero: {
    title: "Um sorriso que combina com você.",
    text: "Cuidado odontológico atento aos detalhes, com foco em facetas, restaurações e estética dental.",
    cta: "Conheça nosso cuidado",
  },
  cuidado: {
    title: "O cuidado começa pela escuta.",
    text: "Antes de qualquer plano, queremos entender você: suas expectativas, sua rotina e o que é importante no seu sorriso. Cada atendimento considera as necessidades de cada paciente.",
  },
  areas: [
    { title: "Implantodontia", text: "Reposição de dentes perdidos com implantes de titânio, devolvendo função mastigatória e estética de forma duradoura." },
    { title: "Harmonização Orofacial", text: "Procedimentos minimamente invasivos para equilibrar o sorriso com as proporções naturais do rosto." },
    { title: "Ortodontia", text: "Alinhamento dos dentes com aparelhos fixos ou removíveis, corrigindo a mordida e melhorando a estética." },
    { title: "Ortopedia Facial", text: "Tratamento do crescimento e desenvolvimento dos ossos da face, indicado especialmente em crianças e adolescentes." },
    { title: "Restaurações Dentárias", text: "Recuperação de dentes danificados ou desgastados com materiais estéticos que imitam a aparência natural do esmalte." },
    { title: "Estética do Sorriso", text: "Planejamento personalizado com facetas, lentes de contato e outros recursos para transformar o sorriso com naturalidade." },
    { title: "Clareamento Dental", text: "Técnicas seguras de clareamento para devolver o brilho e a luminosidade dos dentes, com resultados duradouros." },
    { title: "Prevenção e Manutenção", text: "Consultas regulares, limpeza profissional e orientações de higiene para manter a saúde bucal a longo prazo." },
  ],
  jornada: [
    {
      title: "Escuta",
      text: "Uma conversa sem pressa para entender o que você procura.",
      detalhe: "Antes de qualquer plano, queremos conhecer sua rotina, suas expectativas e o que é inegociável para você. Nenhum tratamento começa sem isso.",
    },
    {
      title: "Planejamento",
      text: "Um plano claro, explicado etapa por etapa.",
      detalhe: "Depois de entender você, montamos um caminho personalizado: quais procedimentos, em que ordem e por quê. Sem surpresas, sem etapas escondidas.",
    },
    {
      title: "Acompanhamento",
      text: "Presença durante todo o tratamento e depois dele.",
      detalhe: "O vínculo não termina no dia do procedimento. Estamos com você na fase de adaptação, nas revisões e no cuidado a longo prazo.",
    },
  ],
  // Equipe: ordem de apresentação dos profissionais no site.
  // Para especialidade, WhatsApp (só números, com DDI 55) e Instagram (sem @), preencha os campos.
  equipe: [
    { nome: "Dr. Paulo Roberto Brunet", cro: "CRO-PR 4625", especialidade: "Ortodontia · Ortopedia Facial · Endodontia", whatsapp: "554195976834", instagram: "dr.paulobrunet", foto: foto1 },
    { nome: "Dra. Indiara Brunet", cro: "CRO-PR 18253", especialidade: "Implantodontia · Harmonização Orofacial", whatsapp: "554196984042", instagram: "draindiarabrunet", foto: foto2 },
    { nome: "Dr. João Guilherme Brunet", cro: "CRO-PR 28614", especialidade: "Odontologia Estética", whatsapp: "554196302548", instagram: "drjoaobrunet", foto: foto3 },
    { nome: "Dra. Giovanna Brunet", cro: "CRO-PR 33247", especialidade: "Implantodontia · Harmonização Orofacial", whatsapp: "554196893080", instagram: "dra.giovannabrunet", foto: foto4 },
    { nome: "Dra. Milenna Brunet", cro: "CRO-PR 40135", especialidade: "Clínica Geral · Ortodontia", whatsapp: "554196983820", instagram: "dra.milennabrunet", foto: foto5 },
  ],
  // Contato da clínica. Campos vazios simplesmente não aparecem no site.
  // whatsapp: só números, com DDI 55 (ex.: 5541999999999). telefone e horarios: texto livre.
  contato: {
    whatsapp: "",
    telefone: "",
    endereco: "Rua João Palomeque, 125 – Novo Mundo, Curitiba – PR, 81050-040",
    horarios: "",
  },
  // Responsável técnico exibido no rodapé (exigência do CFO para publicidade odontológica).
  // Preencha nome e CRO (ex.: { nome: "Dr. Fulano Brunet", cro: "CRO-PR 0000" }).
  responsavelTecnico: { nome: "Victor Volpi", cro: "" },
};
