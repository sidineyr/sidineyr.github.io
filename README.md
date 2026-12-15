# Projetos de Sidiney Rodrigues

**Portfólio de produtos e experiências educacionais.** Para avaliar meu trabalho como conteudista e curador em EdTech, dados e caligrafia, explore as [seis amostras em português, inglês e espanhol](https://sidineyr.github.io/conteudo/), começando por CallGuide, da Letra Perfeita. Cada projeto tem condições próprias de reutilização. Não há licença geral declarada na raiz deste portfólio.

## Portfólio profissional — 14/12/2026

A página inicial apresenta uma atividade de estatística com dados fictícios da oficina Python Swirl. Quatro trajetos duram dez minutos. Ao variar o quinto de 10 a 90 minutos, a média varia de 10 a 26 minutos e a mediana permanece em 10. A atividade funciona no navegador sem enviar respostas.

A busca ignora acentos e combina palavras. Ela filtra os cartões já presentes na página sem consultar os contadores. O contato profissional fica separado das solicitações públicas de correção.

Ao mudar a seleção, confira se os nomes, os destinos e a quantidade dos cartões coincidem com o ItemList no JSON-LD. Atualize as datas das páginas modificadas no sitemap e confira as três versões de /conteudo/.

## Curadoria de conteúdo — 05/12/2026

O portfólio apresenta Sidiney como pedagogo, criador e curador de conteúdo educacional, com design instrucional, EdTech e dados. A página [Amostras de trabalho](https://sidineyr.github.io/conteudo/) reúne seis projetos em português, inglês e espanhol, com público, objetivos, atividades, fontes, decisões pedagógicas e limites.

O manifesto preserva os 15 identificadores e suas métricas; a vitrine mostra 13 projetos disponíveis. Polliniza e Contraprova permanecem registrados como desenvolvimento, fora da seleção pública da home. Em particular, o CallGuide é mantido em destaque: há arquivos no GitHub, e o app está em teste interno na Google Play.

A seleção do arquivo usa o arquivo casa-source/overrides.json, que não é substituído pela atualização de metadados do GitHub. Quarenta referências ficam fora da listagem: 25 forks e 15 experimentos, cópias ou projetos sem um fluxo de uso publicado. As rotas antigas e os cadernos locais são preservados. Ocultar da seleção não altera a visibilidade do repositório, não o exclui e não interrompe seus workflows.

O perfil do GitHub destaca CallGuide, Python Swirl, Einstein, ART, Math! e Filosofia Aberta. Os contadores continuam consultando somente suas fontes originais; a curadoria não cria números de visitas ou resultados de aprendizagem.

Página central dos projetos públicos de educação, ciência e tecnologia de Sidiney Rodrigues.

- Site: https://sidineyr.github.io/
- Sitemap: https://sidineyr.github.io/sitemap.xml

## Revisão de 16/10/2026

Doze projetos e percursos, incluindo Python Swirl, BB, Contraprova e Polliniza.
Descrições conferidas nos READMEs atuais. Contraprova e Polliniza levam ao código e às instruções: não afirmamos publicação online irrestrita nem APIs configuradas.

### Contadores de interesse

`project-votes.js` consulta o CounterAPI público (`counterapi.com`, não `counterapi.dev`), namespace `sidineyr.github.io`, ação `portfolio-choice-v1`, chave estável por projeto. A carga inicial usa `readOnly=true`; somente o botão envia incremento. Totais começam no serviço, sem números artificiais. Links não dependem da API.

Cada navegador guarda uma marca por projeto em localStorage; falhas de armazenamento usam memória. Outra aba recebe a marca pelo evento storage. Não há autenticação: dados são indicativos e podem sofrer repetição/abuso; não representam pessoas únicas ou resultados educacionais. Não usar como eleição. O serviço externo recebe dados técnicos da conexão, mas não recebe nomes, respostas ou conteúdo dos projetos. As requisições omitem cookies e referrer.

Timeout de dez segundos, validação de resposta e erro explícito sem falso zero. Escritas sem confirmação não são repetidas automaticamente, pois o servidor pode já ter contado. Não há armazenamento de credenciais. A disponibilidade depende de terceiro. Documentação: https://counterapi.com/


## Contador de acessos (16/10/2026)

A página inicial exibe um contador público Hits, chave `sidineyr.github.io/universidade`. Conta carregamentos do indicador desde a instalação, não pessoas únicas. O serviço externo recebe dados técnicos da conexão; nenhuma resposta de atividade é enviada. O portfólio consulta o total pela API de estatísticas, sem carregar o SVG e sem acrescentar acessos. Histórico anterior à instalação não foi estimado.


## Contadores originais dos projetos

`metrics-sources.json` mapeia cada contador existente, sem mudar chaves nem importar números manuais. `project-metrics.json` é uma consulta datada, não soma de interesse e acesso. Horizonte registra conclusões, Atlas registra leituras da página inicial, QV usa VisitorBadge e BB usa Hits. Novos indicadores Hits contam carregamentos apenas desde 16/10/2026.

O workflow `refresh-metrics.yml` consulta endpoints de estatísticas somente leitura a cada seis horas, registra o JSON e publica o Pages. Não consulta SVG nem VisitorHit. Falhas conservam último valor confirmado com data e estado pendente; sem histórico confirmado, exibe indisponível. Fontes bloqueadas podem exigir correção no provedor. Não há garantia de execução pontual do agendamento do GitHub. Exibir o portfólio nunca deve gerar visita nos projetos.

## Ordenação e histórico (06/11/2026)

Cards podem ser ordenados por acessos, atualização do código ou nome. A ordem de acessos usa os últimos valores confirmados, em ordem decrescente; acessos/visitas/leituras primeiro, conclusões de testes depois e contagens indisponíveis por último. Empates seguem o nome. Essas métricas têm períodos e definições diferentes e não representam visitantes únicos.

Cada card consulta `project-updates.json`, com até cinco mensagens reais de commits e links para o histórico completo. Isso documenta alterações no código, sem afirmar que foram publicadas. Universidade filtra a pasta `universidade` do portal. `scripts/sync-updates.py` atualiza o snapshot no mesmo workflow de seis horas dos contadores, preservando dados e datas anteriores em falhas. Nenhuma credencial é enviada ao navegador.

Quality View: em 06/11/2026, VisitorBadge retornou HTTP 403. Substituído por Hits com chave `sidineyr.github.io/qv`, sem importar ou estimar o histórico anterior. O projeto carrega o SVG; o portfólio lê somente a API de estatísticas.

## Math! no portfólio — 04/12/2026

O manifesto agora reúne 15 projetos, incluindo [Math!](https://sidineyr.github.io/math/) e um destaque na home. O contador original é instalado no próprio Math!, com a chave pública Hits `sidineyr.github.io/math` e início em 04/12/2026. Mede carregamentos do indicador, não visitantes únicos; visitas anteriores não foram estimadas. O indicador permanece fora da renderização de aulas e idiomas, evitando incrementos a cada interação.

O portfólio lê o snapshot gerado a partir de `https://hits.sh/api/urns/sidineyr.github.io/math`, sem carregar o SVG. A consulta segue o workflow de seis horas já existente; em falhas, preserva a última leitura confirmada. O histórico é consultado no repositório `sidineyr/math`, separado deste portal. A política do Math! informa a conexão ao fornecedor, sem enviar anotações ou credenciais.
