const examples = {
  menu: { idea: "Um organizador de cardápio semanal", audience: "Minha família", friction: "Decidir as refeições e lembrar o que comprar" },
  workshop: { idea: "Uma página que monta a agenda de um workshop", audience: "Facilitadores e participantes", friction: "Organizar blocos, horários e responsáveis" },
  sales: { idea: "Um painel simples para acompanhar oportunidades comerciais", audience: "Uma pequena equipe de vendas", friction: "Saber qual conversa precisa do próximo passo" },
};

const form = document.querySelector("#idea-form");
const ideaInput = document.querySelector("#idea");
const audienceInput = document.querySelector("#audience");
const frictionInput = document.querySelector("#friction");
const emptyState = document.querySelector("#empty-state");
const planElement = document.querySelector("#plan");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");
let currentPlan = null;

function sentence(value) {
  const cleaned = value.trim().replace(/[.!?]+$/, "");
  return cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
}

function fillExample(example) {
  ideaInput.value = example.idea;
  audienceInput.value = example.audience;
  frictionInput.value = example.friction;
  emptyState.hidden = false;
  planElement.hidden = true;
  copyStatus.hidden = true;
}

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => fillExample(examples[button.dataset.example]));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const idea = ideaInput.value.trim();
  const audience = audienceInput.value.trim();
  const friction = frictionInput.value.trim();

  currentPlan = {
    title: idea,
    problem: `${audience}: hoje ainda é difícil ${sentence(friction)}.`,
    version: "Uma página única em que esse público registra as informações essenciais e recebe uma resposta clara, pronta para usar.",
    steps: [
      "Criar o formulário com somente os dados indispensáveis.",
      "Transformar as respostas em uma primeira entrega útil.",
      "Testar com uma pessoa e ajustar o que não ficou claro.",
    ],
    out: "Login, pagamentos, banco de dados e integrações externas ficam para uma próxima versão.",
    success: "Uma pessoa desse público consegue usar a primeira versão sem explicação e chegar a um resultado em menos de cinco minutos.",
  };

  document.querySelector("#plan-title").textContent = currentPlan.title;
  document.querySelector("#plan-problem").textContent = currentPlan.problem;
  document.querySelector("#plan-version").textContent = currentPlan.version;
  document.querySelector("#plan-out").textContent = currentPlan.out;
  document.querySelector("#plan-success").textContent = currentPlan.success;
  const steps = document.querySelector("#plan-steps");
  steps.replaceChildren(...currentPlan.steps.map((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    return item;
  }));
  emptyState.hidden = true;
  planElement.hidden = false;
  copyStatus.hidden = true;
});

copyButton.addEventListener("click", async () => {
  if (!currentPlan) return;
  const text = `${currentPlan.title}\n\nProblema\n${currentPlan.problem}\n\nPrimeira versão\n${currentPlan.version}\n\nPassos\n${currentPlan.steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\nFora de escopo\n${currentPlan.out}\n\nCritério de sucesso\n${currentPlan.success}`;
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
  } else {
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.append(temporary);
    temporary.select();
    document.execCommand("copy");
    temporary.remove();
  }
  copyStatus.hidden = false;
});

fillExample(examples.menu);
