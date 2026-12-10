```text
Developed-by: Sena JG <senajg@senajg.com>

(Sena JG is a Systems Architect, Information Technology Professional, Information and Communications Technology Professional, Computer Science Graduate, Web Designer, Webmaster, DevOps Engineer, Systems Analyst, and Computer Graphics and 3D Systems Developer)
Developer of the world's first 3D CASE tool
(Sena JG é Arquiteto de Sistemas, Profissional de Tecnologia da Informação, Profissional de Tecnologia da Informação e Comunicação, Graduado em Ciência da Computação, Web Designer, Webmaster, Engenheiro DevOps, Analista de Sistemas e Desenvolvedor de Sistemas de Computação Gráfica e em 3D)
Desenvolvedor da primeira ferramenta CASE 3D do mundo

Co-developed-by: Anthropic Claude Opus 5.5 <noreply@anthropic.com>
```

Sena JG é Analista de Tecnologia da Informação, profissional e atuante, e Cientista da Computação por formação, além de escritor em temas de Ciência, Filosofia e Artes, tendo sido um autor visionário, descrevendo com décadas de antecedência muita coisa que veio a ser descoberta, inventada ou conjecturada só depois.

# ORDEM EXPRESSA: ler a continuação deste arquivo antes de qualquer tarefa

> Decisão do autor, 09/12/2026: "tem que ser uma ordem expressa para ler o continuation, e todo o arquivo de agents.md tem que ter o seu continuation."

1. Antes de qualquer tarefa, todo agente (o Claude, o Codex, o Gemini, o GitHub Copilot e qualquer outro) lê o [`AGENTS.continuation.md`](AGENTS.continuation.md), na raiz do repositório; em português, o [`AGENTS-PORTUGUESE.continuation.md`](AGENTS-PORTUGUESE.continuation.md). A continuação faz parte destas instruções.
2. Todo `AGENTS.md`, em cada um dos quatro repositórios, tem a sua continuação.

# REGRA ULTRAURGENTE: toda mudança de página vai na hora para os sitemaps

> Decisão do autor, 08/12/2026: "Toda página que muda e tiver reflexo no sitemap.xml, nos 2 sites que existem, os reflexos têm que ser espelhados com urgência assim que houver a mudança." O motivo: "eu não quero ser enquadrado no shadow ban ou ser desenquadrado das normas vigentes do sitemap e do Google Search Console."

1. Na mesma publicação que muda uma página do senajg.com.br ou do senajg.com, o `sitemap.xml` daquele site muda junto:
   1. o `<lastmod>` de toda página que mudou de texto, links, estrutura ou dados estruturados (só estilo não conta);
   2. uma página nova entra, com as marcas de idioma; uma página que sai, ou vira redirecionamento, sai do sitemap;
   3. as marcas de idioma (`xhtml:link`) acompanham as páginas, nos dois sitemaps.
2. Antes de enviar, o agente confere os dois sitemaps pelas regras oficiais, com o `tools/confere_sitemaps.py` (o `docs/runbook.md` do repositório privado, seção 6).
3. A regra do Google: "The `<lastmod>` value should reflect the date and time of the last significant update to the page." (https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
4. **Atualização de 10/12/2026, às 17h22 (UTC−3) (decisão do autor): a acurácia do sitemap é muito importante, e ele fica sempre em dia com o que está no ar.** O autor: "a acurácia é muito importante quanto ao sitemap e mantê-lo online." Por isso:
   1. a conferência dos sitemaps (`tools/confere_sitemaps.py`) roda **por último**, depois de tudo que muda arquivos (inclusive o `tools/sobe_versao.py` e o `tools/gen_leia_me.py`), e de novo logo antes do envio; com qualquer "a conferir", nada é enviado;
   2. o sitemap enviado descreve o que vai estar no ar depois do envio, nem mais nem menos: as páginas da prévia que ainda não foram publicadas não entram;
   3. o que aconteceu na v5.1.0 (rev.134), para não se repetir: `docs/errata.md`, nº 17, no repositório privado.

# Regra básica: publicar primeiro, verificar depois

> Decisão do autor, 28/11/2026. É a regra 18 do `AGENTS.md` do repositório privado e fica no começo deste arquivo para ter destaque.

1. O verificador completo (`tools/verifica_site.js`) não roda por padrão.
2. Ele roda só quando o autor quer:
   1. quando o agente sentir que o autor terminou um trabalho, pergunta se ele quer rodá-lo.
3. Primeiro vem a publicação, depois o verificador:
   1. quando o autor manda publicar, o agente publica na hora, sem o verificador;
   2. o verificador roda depois;
   3. se ele achar erro, o autor muda a publicação: o que estiver errado fica só minutos ou horas no ar.
4. A regra 15 não muda: antes do "grave" e antes do "commit", o agente mostra ao autor o que vai ser gravado e espera a confirmação.

# Importante: Diretrizes inquebráveis

> Leia isto primeiro. São as diretrizes inquebráveis do autor.

## 1. Confirmar com o autor antes de gravar e antes de enviar

1. É a regra 15 do `AGENTS.md` do privado, uma diretriz inquebrável (decisão do autor, 26/11/2026).
2. Antes do commit local ("grave"), o agente mostra ao autor exatamente o que vai ser gravado:
   1. os arquivos;
   2. o texto;
   3. a mensagem do commit, como o `git show` vai mostrar.
3. Depois, o agente espera a confirmação do autor.
4. Antes do envio ao GitHub ("commit"), o agente faz a mesma coisa.
5. Sem a confirmação, nada é gravado nem enviado, mesmo que pareça óbvio.
6. Esta diretriz está escrita em mais de um lugar de propósito, para ter destaque (decisão do autor, 27/11/2026).

## 6. O cabeçalho de todos os arquivos

1. Tudo, em todos os lugares, começa com o cabeçalho:

   ```text
   Developed-by: Sena JG <senajg@senajg.com>

   (Sena JG is a Systems Architect, Information Technology Professional, Information and Communications Technology Professional, Computer Science Graduate, Web Designer, Webmaster, DevOps Engineer, Systems Analyst, and Computer Graphics and 3D Systems Developer)
   Developer of the world's first 3D CASE tool
   (Sena JG é Arquiteto de Sistemas, Profissional de Tecnologia da Informação, Profissional de Tecnologia da Informação e Comunicação, Graduado em Ciência da Computação, Web Designer, Webmaster, Engenheiro DevOps, Analista de Sistemas e Desenvolvedor de Sistemas de Computação Gráfica e em 3D)
   Desenvolvedor da primeira ferramenta CASE 3D do mundo

   Co-developed-by: Anthropic Claude Opus 5.5 <noreply@anthropic.com>
   ```

2. A descrição do autor vem primeiro em inglês, completa. Logo abaixo, vem em português.
3. Sempre há uma linha em branco depois da linha do `Developed-by`.
4. Há uma linha em branco depois da linha que cita o Claude.
   1. Quando a linha do `Claude-Session` vem logo abaixo dela, a linha em branco vem depois do `Claude-Session`.
5. Os arquivos não levam a linha do `Claude-Session`, porque o endereço dela muda a cada sessão. As mensagens dos commits levam.

## 7. Como se escreve todo texto

1. Endentado e estratificado, com quantos níveis forem precisos.
2. Coerente, claro e fluido.
3. Em frases bem curtas, fáceis de entender.
4. Completo, até o mínimo detalhe: todas as informações, com tudo mencionado.
5. Sem perder nada: nenhuma vírgula, palavra de informação verdadeira, item, trecho ou nuance.
6. O texto em bloco ("blockante"), atarracado, caótico e entrópico vira lixo informacional, querendo ou sem querer:
   1. ele se perde;
   2. pessoas, agentes de IA e algoritmos acabam por ignorá-lo;
   3. ele não é documentável.

## 9. Como os agentes de IA tratam as regras do autor

1. Repetem tudo o que o autor disse, sem perder nada.
2. Não acrescentam nada sem a permissão do autor.
3. Não retiram nem alteram nada: nenhuma ideia e nenhuma informação, por menor que seja.
4. Escrevem em frases curtas e organizadas, com tudo mencionado.
5. Qualquer ideia de um agente vai ao autor como proposta.

# Instruções para agentes de IA: o Claude e os outros assistentes de código

## 1. Se você é uma IA chegando aqui

1. Este repositório é só a saída.
2. As páginas daqui são feitas pelos programas do repositório privado do projeto, `avisnet-ship-it/privado`.
   1. São os geradores e os aplicadores, na esteira do `tools/confere_reconstrucao.py`.
3. O privado é a memória de tudo no projeto:
   1. as regras de trabalho com o autor;
   2. a ordem de leitura;
   3. os procedimentos;
   4. a infraestrutura.
4. As regras completas ficam num lugar só: no privado.
5. Comece pelo `AGENTS.md` do privado.
   1. É preciso ter acesso a ele.
   2. Quem dá o acesso é o autor.

## 2. O que fazer e o que não fazer

1. Não mude as páginas daqui direto.
   1. A mudança vai para os programas do privado.
   2. A conferência da reconstrução tem de refazer este site exatamente (`docs/runbook.md` do privado).
2. Antes de qualquer coisa de versão, branch, tag ou Release, leia o `VERSIONING.md` do privado.
3. Este repositório é público:
   1. nada interno entra aqui;
   2. os únicos e-mails permitidos são os de contato dos domínios.
4. As traduções seguem o original em português do autor (decisão do autor, 06/12/2026: "Quando eu coloco alguma coisa no meu site em português, normalmente vem de algo sentido, algo vivido, algo intuído, livro canalizado e a emoção também. Então, não estando gramaticalmente errado, tem que ser preservado. E tem que ser ido, às vezes, ipsis literis para o inglês, para o italiano e para os outros idiomas."):
   1. se o texto em português não estiver gramaticalmente errado, ele fica exatamente como o autor escreveu;
   2. as outras línguas o traduzem frase por frase, tão ao pé da letra quanto a língua permitir (às vezes ipsis litteris), sem acrescentar, tirar ou suavizar nada;
   3. quando a forma literal não funcionar na outra língua, o agente avisa o autor e mostra as opções antes de mudar;
   4. os títulos oficiais, os nomes das séries e os nomes comerciais dos botões de compra ficam como são.
5. Os arquivos temporários deste repositório nunca entram aqui: vão para o repositório privado, em `_temp/pub/avisnet-ship-it.github.io/` (o `ARCHITECTURE.md` do repositório privado, seção "Os temporários (`_temp/`)", parte 1, item 2; decisão do autor, 07/12/2026).
6. Todo `.md` deste repositório vai para o painel do laboratório e fica acessível, com um espelho `.html` formatado igual e um espelho `.txt` igual (o `FEATURES.md` do repositório privado, seção 1.1; decisão do autor, 07/12/2026).

## 3. Quem faz o quê

1. O autor:
   1. cria a tag anotada, com o Git, no MobaXterm, no computador dele (desde 24/11/2026; antes, num codespace);
   2. cria a Release, na tela do GitHub.
      1. Atualização de 27/11/2026: na v4.3.1, as Releases saíram por um `.sh` preparado pelo Claude, pela API do GitHub.
2. O Claude:
   1. grava os commits;
   2. cria as branches `stable/X.Y.Z` pela ferramenta do GitHub (a API);
   3. prepara os textos e os comandos;
   4. confere tudo pela leitura.
3. O ambiente do Claude recusa enviar tags e branches pelo Git (HTTP 403).
   1. Atualização de 27/11/2026: o envio de uma branch pelo Git funcionou (a correção da `stable/4.3.1` do laboratório). O envio de tags não foi testado.

## 4. Outros documentos do privado

1. Como o projeto é montado: o `ARCHITECTURE.md`.
2. O registro de cada mudança: o `CHANGELOG.md`.

## 5. Sobre este arquivo

1. O Claude Code lê o `CLAUDE.md` automaticamente no começo de cada sessão (o padrão `CLAUDE.md`).
2. Este texto é o mesmo em quatro arquivos: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` e `.github/copilot-instructions.md`. Não há `CODEX.md`: o Codex lê o `AGENTS.md` (decisão do autor, 08/12/2026).
3. Esses arquivos ficam só em inglês. Cada um tem um espelho em português, com a tradução exata: `AGENTS-PORTUGUESE.md`, `CLAUDE-PORTUGUESE.md`, `GEMINI-PORTUGUESE.md` e `.github/copilot-instructions-portuguese.md` (decisão do autor, 30/11/2026).

# A continuação deste arquivo

> **Este arquivo continua no [`AGENTS.continuation.md`](AGENTS.continuation.md), na raiz do repositório; em português, no [`AGENTS-PORTUGUESE.continuation.md`](AGENTS-PORTUGUESE.continuation.md) (decisão do autor, 01/12/2026).**

1. Este arquivo fica abaixo de 32 KiB, porque o Codex lê no máximo 32 KiB dos arquivos de instruções e corta o resto sem nenhum aviso (relato openai/codex#13386, ainda aberto).
2. O que não coube está no `AGENTS.continuation.md`, palavra por palavra, escolhido por ordem de importância.
3. O Claude Code e o Gemini CLI o carregam sozinhos, pelo import da última linha. Qualquer outro agente (Codex, GitHub Copilot) o lê antes de qualquer tarefa que este arquivo não cubra. **Atualização de 09/12/2026 (decisão do autor):** todo agente o lê antes de qualquer tarefa, pela ordem expressa no começo deste arquivo.
4. Ele guarda as diretrizes 2, 3, 4, 5, 8, 10 e 11.
5. Cada arquivo dos agentes de IA tem o seu espelho em português, com a tradução exata, e o seu `.html` e o seu `.txt`.

@./AGENTS-PORTUGUESE.continuation.md
