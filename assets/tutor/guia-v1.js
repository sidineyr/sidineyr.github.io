/* Tutor do CallGuide. Orientações locais, sem coleta de respostas. */
(() => {
  const source = document.currentScript;
  const key = source.dataset.guia;
  const guides = {
    inicio: ['Portfólio','Arraste o controle do quinto trajeto. Observe qual medida muda.','Procure “física” na busca de projetos. Abra Einstein para testar uma hipótese.','Para ver como uma aula foi pensada, abra as amostras de trabalho e escolha um idioma.'],
    math: ['Math!','Escolha uma pergunta e faça uma previsão antes de abrir o laboratório.','Se você dividir o mesmo inteiro em quatro partes, quantos quartos formam a metade? Faça um desenho.','Compare dois quartos com um meio. Explique por que ocupam o mesmo espaço.'],
    art: ['ART','Escolha uma obra. Qual detalhe chamou sua atenção primeiro?','Observe duas cores e trace com o dedo o caminho do seu olhar.','Faça um esboço trocando uma cor. O que mudou no ponto de atenção?'],
    einstein: ['Einstein','Abra a bancada de forças. Imagine o que acontece com a aceleração quando a massa aumenta.','Mantenha a força resultante constante. Compare a aceleração antes e depois de dobrar a massa.','Confira no gráfico se a aceleração caiu pela metade. Qual variável ficou fixa?'],
    horizonte: ['Horizonte','Complete “Eu quero ser…” com algo que gostaria de experimentar.','Compare duas áreas e procure uma tarefa cotidiana que você gostaria de realizar.','Escolha uma pergunta para fazer a alguém da área. O resultado é uma pista para explorar.'],
    'quality-view': ['Quality View','Escolha um momento tranquilo e leia as opções de resposta.','Responda no seu ritmo. Se estiver em um aparelho compartilhado, lembre que o histórico fica no navegador.','No painel, identifique uma dimensão que mereça atenção. Guarde seus resultados em privado.'],
    'python-swirl': ['Python Swirl','Abra o primeiro módulo e faça uma previsão antes de executar uma célula.','Experimente sum([10, 10, 10, 10, 60]) / 5. Depois troque 60 por 90.','As médias são 20 e 26. Por que o valor central continua sendo 10?'],
    chemical: ['Chemical','Escolha o construtor de átomos e observe o número de prótons.','Altere apenas a quantidade de elétrons. O nome do elemento mudou?','Compare a carga antes e depois. O número de prótons identifica o elemento.'],
    filosofia: ['Filosofia Aberta','Escolha uma passagem e destaque a ideia que o autor quer defender.','Reescreva a conclusão com suas palavras. Qual razão a sustenta?','Registre no caderno um contraexemplo e confira se a conclusão precisa de ajustes.'],
    biosfera: ['Biosfera Aberta','Comece pela germinação. O que você espera observar primeiro?','Acompanhe a sequência e compare a raiz com a parte que cresce acima do solo.','Desenhe duas etapas e marque uma mudança que você consegue explicar.'],
    atlas: ['Atlas do Sagrado','Escolha um módulo e situe a tradição estudada no tempo e no espaço.','Compare duas fontes. Quem está falando e em qual contexto?','Registre uma semelhança e uma diferença, preservando a diversidade de cada tradição.'],
    bb: ['Bê-á-Bá da Internet e da IA','Abra o laboratório de mensagens. Procure palavras que criam urgência.','Examine quem enviou a mensagem e o que ela pede, sem abrir links suspeitos.','Como conferir a informação por um canal oficial que você já conhece?'],
    universidade: ['Universidade da IA','Escolha uma pergunta que gostaria de investigar.','Abra um projeto relacionado e anote uma hipótese antes de fazer a atividade.','Compare sua resposta com uma fonte indicada e registre uma dúvida para a próxima aula.'],
    callguid: ['CallGuide','Conheça as opções de download. A versão da loja ainda está em teste interno.','No aplicativo, escolha uma letra e observe a direção do primeiro traço em velocidade baixa.','Pause, tente desenhar a letra e depois repita no papel. Compare o movimento com o modelo.'],
    cursos: ['Oficinas','Escolha uma questão que desperte sua curiosidade.','Registre uma hipótese antes de consultar o exemplo comentado.','Compare sua resposta com a explicação e formule uma nova pergunta.']
  };
  if (!guides[key] || document.getElementById('sr-guia')) return;
  const host=document.createElement('div');
  host.id='sr-guia';
  const root=host.attachShadow({mode:'open'});
  const image=new URL('poses.webp',source.src).href;
  root.innerHTML=`<style>
    :host{all:initial;display:block;color-scheme:dark}
    *{box-sizing:border-box;font:inherit}
    button,dialog{font:600 16px/1.45 system-ui,sans-serif;color:#fff}
    button{border:1px solid #9c93d1;border-radius:24px;min-height:44px;padding:8px 14px;background:#302451;cursor:pointer}
    button:focus-visible{outline:3px solid #ffe977;outline-offset:3px}
    button:hover{border-color:white;background:#523487}
    .portrait{display:block;flex:none;width:46px;height:46px;border-radius:50%;background:#214d60 url("${image}") 0 0/200% 200% no-repeat}
    .launch{display:flex;align-items:center;gap:8px;position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:1000;padding:4px 16px 4px 4px;border:2px solid #6affdc;border-radius:40px;background:#20163d;box-shadow:0 4px 18px #09082350}
    dialog{padding:0;background:#191432;width:min(92vw,380px);max-height:88dvh;overflow:auto;border:2px solid #9e8cff;border-radius:26px;box-shadow:0 18px 70px #09031a80;text-align:left}
    dialog::backdrop{background:#08041bc2}
    section{padding:20px}header,footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
    header{color:#7af9e1}header button{padding:4px 12px;font-size:14px}
    dialog .portrait{width:min(100%,224px,34dvh);height:auto;aspect-ratio:1;margin:16px auto;border-radius:24px}
    h2{font-size:1.25rem;margin:12px 0 0;color:#ffe998}p{font-weight:400;line-height:1.55;margin:10px 0 20px}
    .next{color:#130b27;background:#7af9e1}.next:hover{background:#ffe998}
    button:disabled{opacity:.55;cursor:default}
    @media(max-width:660px),(max-height:520px){.launch{right:8px;padding:3px}.launch span{display:none}.launch .portrait{width:42px;height:42px}}
    @media(prefers-reduced-motion:no-preference){.launch:hover .portrait{transform:rotate(-8deg)}.portrait{transition:transform .22s ease}}
    </style><button class="launch" aria-label="Abrir guia do tutor" aria-haspopup="dialog"><i class="portrait"></i><span>Guia do tutor</span></button>
    <dialog aria-labelledby="topic" aria-describedby="tip"><section><header><b></b><button class="close">Fechar</button></header><div aria-live="polite" aria-atomic="true"><i class="portrait"></i><h2 id="topic"></h2><p id="tip"></p></div><footer><button class="back">Voltar</button><button class="next">Avançar</button></footer></section></dialog>`;
  if (key === 'art') {
    // A abertura do ateliê tem o próprio diálogo e ocupa a tela por até 20 s.
    const style = document.createElement('style');
    style.textContent = 'body:has(#view > .loading,dialog.atelier-intro[open]) #sr-guia {display:none!important}';
    document.head.append(style);
  }
  document.body.append(host);
  const get=s=>root.querySelector(s), dialog=get('dialog'), launch=get('.launch');
  let current=key,step=0,returnTo;
  function paint(){
    const data=guides[current];
    get('header b').textContent=data[0];
    get('#topic').textContent=['1 de 3 · Comece aqui','2 de 3 · Experimente','3 de 3 · Agora é com você'][step];
    get('#tip').textContent=data[step+1];
    get('dialog .portrait').style.backgroundPosition=['100% 0','0 100%','100% 100%'][step];
    get('.back').disabled=!step;
    get('.next').textContent=step===2?'Concluir':'Avançar';
    dialog.scrollTop=0;
  }
  function open(id,origin){current=id;step=0;returnTo=origin;paint();dialog.showModal()}
  launch.onclick=()=>open(key,launch);
  get('.close').onclick=()=>dialog.close();
  get('.next').onclick=()=>{if(step===2)dialog.close();else{step++;paint()}};
  get('.back').onclick=()=>{if(step){step--;paint();if(!step)get('.next').focus()}};
  dialog.onclose=()=>returnTo?.focus({preventScroll:true});
  if(key==='inicio')document.querySelectorAll('#projects [data-project]').forEach(card=>{
    const id=card.dataset.project;if(!guides[id])return;
    const btn=document.createElement('button');btn.type='button';btn.className='sr-tip';
    btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-label','Dicas do tutor para '+guides[id][0]);
    btn.textContent='Dicas do tutor';btn.onclick=()=>open(id,btn);
    card.querySelector('.access-metric').before(btn);
  });
})();
