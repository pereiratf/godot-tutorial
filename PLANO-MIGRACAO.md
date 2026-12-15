# Plano de migração — Curso v2 (Godot 4.8 · KayKit · aulas em ciclos)

> Status: **aprovado em 14/12/2026** · fase F0 (spikes) concluída no mesmo dia, ver 6.1.1 · **F1 concluída** (projeto base v2 na branch `v2` do starter, CSS/JS compartilhados na branch `v2` daqui; A4 e A7 terminam na F2/F4) · **F2 concluída** (gabarito com 1 tag por ciclo + testes por tag, ver 6.2.1) · **F3 em andamento**: piloto da Aula 2.1 escrito (ver 5.6), falta o ensaio cronometrado · criado em 14/12/2026 · **sem data fixa**: o curso é montado e testado primeiro, depois submetido à universidade para aprovação e encaixe no calendário
> Nada de código antes de fechar a seção 10 (decisões pendentes) e rodar os spikes da seção 6.1.

---

## 0. Resumo em uma tela

| # | Mudança | Impacto | Esforço |
|---|---|---|---|
| 1 | Godot 4.7 → **4.8** (C# exige **.NET 10**) | Baixo no código, **alto nas capturas de tela do editor** (o editor foi redesenhado) | Pequeno |
| 2 | Sunny Land (pixel art 2D) → **KayKit (3D low-poly), jogado como 2D** | **Muito alto**: troca toda a família de nodes 2D pela 3D. Quase toda prática é reescrita | Grande |
| 3 | Aulas em **ciclos teoria → demonstração → prática** | Alto: reestrutura todas as 18 aulas (hoje: abas Conteúdo → Prática → Desafio → Resumo) | Grande |
| 4 | Melhorias no HTML | Médio. Parte delas é **pré-requisito** para facilitar 2 e 3 | Médio |

**Divisão em dois cursos (decidido 14/12):**
- **Curso 1 (o primeiro a ficar pronto):** Módulos 01–06. Um jogo de plataforma completo, jogado em 2 eixos (X/Y), **sem inimigos**: o desafio vem de obstáculos e mecânicas do pack.
- **Curso 2, depois:** a terceira dimensão (girar o mapa), inimigos e técnicas avançadas. **Exige o Curso 1.**
- **O material serve para estudar sozinho** (seção 5.4). Quem estudou o Curso 1 por conta própria pode se inscrever direto no Curso 2, depois de passar pela autoavaliação de entrada.

**Reposicionamento (15/12, vale sobre o que estiver diferente neste plano):** este material é a **Trilha Godot**, preparação à parte. O curso presencial, de 40 h em 8 encontros, ensina **UX e design universal em jogos** e parte do protótipo pronto (`curso-1-fim`), apresentado no primeiro encontro. As mecânicas 3D (destravar o Z, girar o mundo) entram nele como alívio de conteúdo. Ficam a rever: o ritmo presencial da seção 5.3, os 9–10 encontros da D11 e o escopo do Curso 2. A distribuição das 40 h está em proposta, no Notion (Briefing).

**Ideia central da arquitetura:** usar **nodes 3D desde o início** (`CharacterBody3D`, `GridMap`, `Camera3D`...), com o eixo **Z travado em 0**. Para o aluno, o jogo é 2D: ele só mexe em X e Y. No Curso 2, "destravar o Z e girar o mapa" vira uma consequência natural, e não uma reescrita. Pré-renderizar os modelos como sprites 2D impediria a rotação do mapa, por isso fica descartado.

**Bônus pedagógico:** em 3D o **Y cresce para cima**. A explicação atual de que "no 2D do Godot o Y cresce para baixo", que sempre confunde, desaparece. Gravidade negativa e pulo positivo batem com a física da escola.

---

## 1. Godot 4.8

### 1.1 Fatos levantados
- 4.8 estável saiu em **10/12/2026**. O zip `Godot_v4.8-stable_mono_win64.zip` já está em `Downloads` (ainda não extraído).
- C# exige **.NET 10 SDK**. Você já tem o `10.0.100` instalado. Quem usar Visual Studio precisa da versão **2026** (a 2022 não suporta .NET 10). O VS Code segue funcionando.
- Mudanças que quebram compatibilidade entre 4.7 e 4.8: **nenhuma atinge o código do curso** (as APIs removidas são de BlendSpace2D, DisplayServer, ScriptEditor e GDScript).
- Mudanças que **afetam o material**:
  - **Editor redesenhado**: as telas principais (2D, 3D, Script) agora são docks, as barras de ferramentas do viewport 2D/3D mudaram e o Inspector ficou mais compacto (*New/Load resource* foi para o menu ⋮). → Toda captura e todo mockup do editor (Aula 1.3) e todo passo do tipo "clique em New..." precisam de revisão.
  - O Game view roda **embutido por padrão** em projetos novos. → Rever o "rodar o projeto pela 1ª vez" (Aula 1.3).
  - **Alt+Enter alterna tela cheia** nativamente. → Aula 6.2 (opções): o checkbox de tela cheia continua válido, mas cabe citar o atalho e conferir se algum código nosso conflita.
  - A estratégia de foco padrão virou **"Balloon"** em projetos novos. → Aula 6.x (navegação por foco nos menus): testar se o texto ainda descreve o comportamento real.
  - Contact shadows e multi-bounce AO (Forward+). Relevante agora que o jogo é 3D: o visual fica melhor sem esforço.

### 1.2 Tarefas
- [ ] Extrair o 4.8 para um local fixo (ex.: `C:\Tools\Godot_4.8`) e atualizar o atalho do VS Code (Aula 1.1).
- [ ] Criar o projeto base v2 **direto no 4.8** (não migrar o Sunny Land: ele será substituído). Renderizador **Forward+** (alinhado ao roadmap; o base atual está em `mobile`, o que é um desvio a corrigir).
- [ ] Revisar a Aula 1.1 (instalação): link do 4.8 .NET, requisito do .NET 10, versão do VS Code/C# Dev Kit.
- [ ] Gerar um "inventário de UI": `grep` em todas as aulas por termos de interface (`Inspector`, `New`, `Load`, `aba`, `menu`, `clique`) → lista de passos a reconferir no 4.8.
- [ ] Ponto único da versão no HTML (badge "Godot 4.8" vindo de uma variável, e não repetido em 7 arquivos).

---

## 2. Arquitetura "3D jogado como 2D"

### 2.1 Convenções do mundo
| Eixo | Papel | Na fase "2D" do curso |
|---|---|---|
| **X** | horizontal (frente/trás do jogador) | livre |
| **Y** | vertical (cima/baixo), **positivo = para cima** | livre |
| **Z** | profundidade | **travado em 0** para jogador, coletáveis e obstáculos; usado só pelo cenário (fundo) |

- **1 unidade = 1 célula do KayKit** (conferido: `platform_4x2x1` ocupa 4 em X, 1 em Y e 2 em Z; o pivô fica na base, ao centro).
- Trava do Z: `PhysicsBody3D` tem `axis_lock_linear_z` (no Inspector). **A validar no spike S1** se `MoveAndSlide()` respeita a trava. Se não respeitar, o plano B é zerar `_velocity.Z` e `Position.Z` no script (mantendo o padrão `_velocity` + ressincronização).
- **Pedagogicamente**, o Z aparece só como "o número que a gente deixa em zero". `Vector3(x, y, 0)` vira um padrão visual que os alunos aprendem a ignorar.

### 2.2 Tabela de equivalência (o coração da migração)
| Conceito no curso atual (2D) | Equivalente v2 (3D travado) | Observação |
|---|---|---|
| `Node2D`, `Vector2` | `Node3D`, `Vector3` | Z sempre 0 |
| `CharacterBody2D` | `CharacterBody3D` | `UpDirection` padrão = `Vector3.Up` |
| Gravidade +Y (para baixo) | Gravidade **−Y** | pulo com Y **positivo** |
| `CollisionShape2D` (retângulo/cápsula) | `CollisionShape3D` (caixa/cápsula) | profundidade da forma ≈ 1 |
| `AnimatedSprite2D` + `FlipH` | `AnimationPlayer` do modelo glTF + **girar o modelo** (`Rotation.Y = ±90°`) | espelhar com escala negativa em 3D é má prática (afeta a luz) |
| `TileSet` + `TileMapLayer` | `MeshLibrary` + **`GridMap`** só com blocos 1×1×1 | plataformas maiores = cenas instanciadas (S2) |
| Colisão por tile (Physics Layer) | `StaticBody3D` + `CollisionShape3D` dentro da cena-fonte da MeshLibrary | caixas simples |
| **Plataforma one-way** (Aula 3.1) | ⚠️ **não existe em 3D** (`one_way_collision` é só 2D) | **decisão D3** |
| `Camera2D` (smoothing, limits, zoom) | `Camera3D` + **script de seguir** (`Lerp` + `Clamp`) | a Camera3D não tem smoothing nem limits nativos. Vira aula de código (melhor ainda) |
| `Parallax2D` | **profundidade real**: câmera em perspectiva + cenário em Z negativo | o efeito parallax "surge de graça". Ver Aula 3.3 |
| (não havia) | `DirectionalLight3D` + `WorldEnvironment` (céu, luz ambiente) | conteúdo novo, mínimo |
| `Area2D` | `Area3D` | mesma lógica de signals |
| `RayCast2D` (sensores do inimigo) | `RayCast3D` | vai para o Curso 2, junto com os inimigos |
| Pisão no inimigo (`Bounce()`, impulso externo) | **mola** (`spring_pad`) chama `Bounce()` no jogador | o conceito de impulso externo continua no Curso 1 |
| (não havia) | `AnimatableBody3D` (plataforma móvel) | conteúdo novo, Aula 4.3 |
| HUD (`CanvasLayer`/`Control`) | **igual** | UI continua 2D, nada muda |
| `GetTree().ChangeSceneToFile`, autoloads, `ConfigFile`, `user://` | **igual** | Módulos 05 e 06 quase intactos |

### 2.3 Câmera (decisão D2)
- **Recomendado: perspectiva com FOV baixo (~30–40°)**, de lado e afastada. Fica com aparência de 2D, dá parallax natural com o cenário de fundo e combina com o visual do KayKit. Na aula de girar o mapa, a transição é linda.
- Alternativa: **ortogonal**. É 100% "2D" (sem distorção), mas o fundo deixa de ter parallax, e a Aula 3.3 precisaria de outra solução.
- Testar as duas no spike S4 e decidir pela aparência no projetor.

### 2.4 Dica-chave para o editor
Ensinar desde a Aula 1.3 a trabalhar na **vista Frontal + ortogonal** do viewport 3D (tecla 1 do numpad e alternar orto). Assim o editor "parece 2D". O 4.8 ainda trouxe uma opção da grade do GridMap seguir o eixo da câmera na vista ortogonal, exatamente o caso de uso do curso.

### 2.5 Preparando o terreno para o Curso 2 (girar o mapa)
O Curso 2 fica fora do escopo atual, mas a arquitetura do Curso 1 (nodes 3D com o Z travado) só se justifica se a rotação for viável. Por isso o **spike S5 continua na fase F0**.

- **Estilo recomendado** (decisão D5): "virar o mundo 90°". A câmera gira em torno do jogador, e o eixo de movimento passa de X para Z. É implementável e didático (Tween, `Basis`, vetores da câmera).
- O estilo "Fez" (o mapa colapsa a profundidade e plataformas distantes viram alcançáveis) exige projetar colisões e é complexo demais. Fica fora, ou entra como desafio extra.
- **Não** antecipar abstrações. Nas aulas iniciais o movimento é em X puro. No Curso 2, **refatorar** para `MoveAxis` (vetor) é, por si só, uma lição ("o código que funcionava precisa evoluir").
- O **spike S5** precisa provar desde já que a rotação funciona com GridMap e com a física. É o maior risco técnico do plano, então tem que ser validado antes de investir no resto.

---

## 3. Mapeamento de assets

### 3.1 Inventário
| Pack (CC0, Kay Lousberg) | O que usar | Observação |
|---|---|---|
| **Platformer Pack 1.0** | terreno, plataformas, armadilhas, coletáveis, bandeira | 107 peças `neutral` + 5 cores (blue, green, red, yellow). Textura única `platformer_texture.png` (atlas) |
| **Character Animations 1.1** | **jogador** (`Mannequin_Medium.glb`) e animações. `Mannequin_Large.glb` fica reservado para o inimigo do Curso 2 | o Platformer Pack **não tem personagem**. Manequins combinam com o tema "pista de obstáculos/game show" (os personagens medievais destoavam, decisão D1). Mesmo pack = modelo e animações feitos um para o outro. Textura única `mannequin_texture.png` |

Personagens medievais (Adventurers, Skeletons) ficaram **descartados** por destoarem do visual do pack de plataforma.

**Curso 1 sem inimigos (decidido 14/12):** o pack tem mecânicas suficientes (molas, plataformas, armadilhas, botões, esteiras) para o inimigo soar forçado. Ele entra no Curso 2: `Mannequin_Large` com `material_override` vermelho, patrulha com `RayCast3D`.

Usar **glTF** (`.glb`/`.gltf`), formato nativo do Godot. Ignorar `fbx`, `fbx(unity)` e `obj`. Copiar para o projeto **só o subconjunto usado** (e não as 3.312 entradas).

### 3.2 De → para
| Papel no jogo | Sunny Land (atual) | KayKit (v2) |
|---|---|---|
| Jogador | Foxy (sprites) | `Character Animations 1.1/Mannequin Character/characters/Mannequin_Medium.glb`, com a **textura recolorida** para uma cor fora da paleta (ex.: laranja/branco). A original é azul e some no terreno (S4) |
| Parado | `idle` | `General: Idle_A` |
| Correndo | `run` | `MovementBasic: Running_A` |
| Pulo | `jump` (2 frames) | `Jump_Start` → `Jump_Idle` (no ar) → `Jump_Land` |
| Dano | `hurt` | `General: Hit_A` |
| Morte / game over | — | `General: Death_A` |
| Vitória (fim de fase) | — | `Simulation: Cheering` |
| Inimigo patrulheiro | Opossum/Eagle | **Curso 2** (`Mannequin_Large.glb` vermelho + `Rig_Large`) |
| Coletável (gema) | Gem | `diamond_yellow` (gira com Tween ou AnimationPlayer). Nome na aula: **diamante** |
| Vida extra | — | `heart_yellow` |
| Item especial (atividade) | — | `star_yellow` |
| Perigo estático (Aula 4.2) | — | `spikeblock_up_red`, `floor_spikes_trap_2x2x1_red` |
| Checkpoint (Aula 4.2) | — | `flag_A_green` (levanta/troca ao ser tocada) |
| Plataforma móvel (Aula 4.3) | — | `platform_4x2x1_green` em `AnimatableBody3D` |
| Mola (Aula 4.3) | (pisão no inimigo) | `spring_pad_green` |
| Terreno | tileset 16×16 | `platform_1x1x1`, `platform_2x2x1`, `floor_wood_*`, `pillar_*` → MeshLibrary |
| Plataformas maiores | tiles flutuantes | `platform_4x2x1`, `platform_6x2x1` (cenas instanciadas ou GridMap multicélula, ver S2) |
| Fim da fase | — | `signage_finish` (neutral) |
| Perigos móveis (atividades) | — | `saw_trap_red`, `swiper_red`, `hammer_spikes_red`, `spikeball` |
| Mecânicas extras (atividades) | — | `conveyor_*_green` (esteira), `button_base_green` + `barrier_*_green` (botão abre barreira, via signal) |
| Fundo (profundidade) | camadas de parallax | peças grandes (`structure_*`, `pillar_*_x8`, `arch_*`) posicionadas em Z negativo |
| Ícones do HUD (2D!) | sprites | ⚠️ **não existem**. Gerar PNG do `heart` e do `diamond` (render via SubViewport ou captura). **Tarefa A6** |

### 3.3 Paleta de cores (D4, decidido 14/12, ajustado no mesmo dia)
Cada cor tem **um significado**, e o jogador aprende a ler a fase pela cor.

**Ajuste:** no pack, os blocos de terreno (`platform_*`) só existem nas 4 cores (topo colorido, laterais cinza). A pasta `neutral` tem madeira, pilares e metal, e não blocos de chão. Por isso o terreno ficou **azul** (o visual padrão das amostras do pack), e "interativo" passou para **verde**.

| Cor | Significado | Exemplos |
|---|---|---|
| **blue** | terreno: "posso pisar, não faz nada" | blocos, plataformas |
| **neutral** (cinza, madeira) | cenário e apoio | pilares, estruturas do fundo, `floor_wood`, placa de chegada |
| **yellow** | coletável: "pegue" | diamante, coração, estrela |
| **red** | perigo: "evite" | espinhos, serras |
| **green** | interativo: "faz algo comigo" | mola, plataforma móvel, checkpoint, botão |

Não depender só da cor: perigo também tem **forma** (pontas), e coletáveis **giram**. Isso conversa com os módulos de Design Universal estacionados no roadmap. A regra de cores pode virar um ciclo curto de game design na Aula 4.2 ("por que o espinho é vermelho?").

### 3.4 Tarefas de assets
- [x] **A1** Personagem: manequim (D1). Paleta: seção 3.3 (D4).
- [x] **A2** Importar `Mannequin_Medium` + Rig_Medium como `AnimationLibrary` (validar no S3 se o root motion está desligado e se os loops vêm marcados). *Feito: `manequim.res` gerado por `tools/gerar_base.gd`.*
- [x] **A3** Montar a cena-fonte da MeshLibrary (peça + `StaticBody3D` + caixa) e exportar `terreno.meshlib`. *Feito: `terreno_fonte.tscn` + `terreno.meshlib` (sem miniaturas: geradas headless).*
- [x] **A4** *(feito: as cenas ganham colisão e script ao longo do gabarito — diamante, espinhos_chao, bandeira, mola, plataforma_movel, chegada)* Fazer as cenas prontas: `diamante.tscn`, `coracao.tscn`, `espinhos.tscn`, `checkpoint.tscn`, `mola.tscn`, `plataforma_movel.tscn`, `chegada.tscn` (sem script: os alunos escrevem os scripts, como hoje).
- [x] **A5** Montar a fase `mapa_1` em GridMap (plano X/Y em Z=0) + cenário de fundo + luz/ambiente. *Feito: 3 buracos, 3 plataformas, torres de fundo com neblina de profundidade; `tools/verificar_base.gd` 14/14.*
- [x] **A6** Gerar os ícones 2D para o HUD (coração, diamante). *Feito: `Assets/UI/icone_*.png` 128 px, fundo transparente, por `tools/gerar_icones.gd`. Coração amarelo (é o mesmo objeto do coletável de vida). O ícone do app fica para a Aula 5.3.*
- [ ] **A7** *(README do starter feito; o index e as aulas trocam os créditos na F4)* Créditos: CC0 não exige, mas citar "Kay Lousberg, kaylousberg.com" no README e no index. Remover as referências ao Sunny Land/Ansimuz.
- [x] **A8** Conferir o peso final do projeto base (alvo < 50 MB para download em aula). *Assets KayKit: 3,1 MB.*
- [x] **A9** Recolorir a textura do manequim (cópia de `mannequin_texture.png` com outro matiz) para o jogador se destacar do terreno azul.
- [x] **A10** Configurar o loop das animações na importação (Idle_A, Running_A, Jump_Idle). Manequim em **escala 0,6 só no modelo visual** (≈ 1,3 m, D14), nunca no `CharacterBody3D`. Cápsula de colisão ≈ raio 0,25 × altura 1,3. Pulo calibrado para ~3 blocos.

---

## 4. Mapa de impacto por módulo/aula

Legenda: 🟢 manter (ajustes leves) · 🟡 adaptar · 🔴 reescrever · ⭐ novo

| Aula | Hoje | v2 | Status |
|---|---|---|---|
| 1.1 Setup | 4.7, .NET | 4.8, **.NET 10**, VS 2026 opcional | 🟡 |
| 1.2 Nodes e cenas | exemplos 2D | mesmos conceitos, exemplos com Node3D. O loop principal é igual | 🟢 |
| 1.3 Editor | painéis 4.7, viewport 2D | **editor 4.8**, viewport 3D, **navegação 3D + vista frontal ortogonal** | 🔴 |
| 2.1 Física | CharacterBody2D, Y para baixo | CharacterBody3D, **Y para cima**, trava do Z, gravidade −Y | 🔴 |
| 2.2 Input | InputMap, GetAxis | quase igual (só o tipo do vetor) | 🟢 |
| 2.3 Personagem completo | AnimatedSprite2D, FlipH | AnimationPlayer do glTF, **girar o modelo** para a direção | 🔴 |
| 3.1 Mundo | TileMapLayer + one-way | **GridMap + MeshLibrary**. One-way conforme D3 | 🔴 |
| 3.2 Câmera | Camera2D smoothing/limits | Camera3D + script de seguir (Lerp, Clamp) | 🔴 |
| 3.3 Parallax | Parallax2D | **"Luz, ambiente e profundidade"**: WorldEnvironment, luz, cenário de fundo. O parallax vem da perspectiva | 🔴 |
| 4.1 Coletáveis | Area2D + Gem | Area3D + diamante (girando), signals, instâncias | 🟡 |
| 4.2 Inimigo → **Perigos e checkpoint** | CharacterBody2D + RayCast2D | espinhos (Area3D) → `TakeDamage()` + `Hit_A` + invencibilidade breve (Timer). Bandeira de checkpoint guarda o ponto de renascer. Ciclo curto: a paleta como linguagem | 🔴 |
| 4.3 Pisão/dano → **Plataformas que agem** | Area2D na cabeça, `Bounce()` | **mola** chama `Bounce()` (o impulso externo continua). **Plataforma móvel** com `AnimatableBody3D` + AnimationPlayer (o jogador é carregado). Atividade: botão que abre barreira (signal entre cenas) ou esteira | 🔴 |
| 5.1 HUD | CanvasLayer | igual, com ícones novos. O dano vem dos espinhos, não do inimigo (o `TakeDamage()`/`LoseLife()` não muda) | 🟢 |
| 5.2 Game loop | troca de cena | igual + animação de morte/vitória | 🟢 |
| 5.3 Export | templates 4.7 | templates 4.8 .NET, tamanho do build 3D | 🟡 |
| 6.1 Menu/pause | — | igual. Talvez fundo 3D animado no menu (desafio) | 🟢 |
| 6.2 Opções/save | volume, tela cheia | + Alt+Enter nativo. Opcional: qualidade gráfica (sombras) | 🟡 |
| 6.3 Transições/remap | — | conferir o foco "Balloon" | 🟢 |
| ⭐ **Aula 1.x: guardar o projeto com Git/GitHub** | — | commit + push ao fim de cada aula. Resolve o congelamento dos laboratórios e serve a quem estuda sozinho | ⭐ |

**Módulo 04 renomeado:** "Inimigos e coletáveis" → **"Coletáveis e obstáculos"** (index e sidebar).

**Curso 2 (fora do escopo atual, escrito depois):** módulo "A terceira dimensão" (destravar o Z, girar o mundo 90°, Tween/Basis, input bloqueado durante o giro, level design em 2 faces), **inimigos** (patrulha com `RayCast3D`, pisão; o conteúdo atual das Aulas 4.2/4.3 é reaproveitado) e candidatos do roadmap: FSM (encaixa bem com `AnimationTree`), áudio, juice, gamepad → touch → mobile. **Atenção:** o mobile com 3D pesa mais. O módulo de migração para mobile vai precisar falar de desempenho.

**Estimativa:** 11 de 18 aulas em 🔴, 3 em 🟡 e 4 em 🟢, mais 1 aula nova (Git). Na prática, **todas** passam pela reestruturação em ciclos (seção 5), então o 🟢 só significa "o conteúdo técnico se mantém".

---

## 5. Novo formato de aula: ciclos

### 5.1 Diagnóstico
Hoje cada aula tem as abas **Conteúdo → Prática guiada → Desafio → Resumo**. Toda a teoria vem antes, e a prática chega só depois de muita exposição. Não há momento de demonstração marcado.

### 5.2 Modelo proposto
Base: **"eu faço → nós fazemos → vocês fazem"** (liberação gradual de responsabilidade).

```
AULA
├─ Abertura (2 min): o que vamos ter funcionando no fim + GIF do resultado
├─ Ciclo 1 ─┬─ 💡 Conceito      (3–7 min)  explicação curta, 1 diagrama
│           ├─ 👀 Demonstração  (3–5 min)  professor faz ao vivo, com roteiro
│           ├─ ✋ Sua vez        (5–15 min) alunos aplicam com uma VARIAÇÃO (não é cópia literal)
│           └─ ✅ Checkpoint            critério observável ("o boneco cai e para no chão")
├─ Ciclo 2 … Ciclo N   (3–5 ciclos por aula)
├─ 🚀 Desafio: ir ALÉM do que foi demonstrado
└─ 📌 Resumo: conceitos, perguntas de verificação, links da documentação
```

**Regras do formato:**
1. **Um conceito por ciclo.** Se o conceito precisa de dois diagramas, provavelmente são dois ciclos.
2. **A demonstração e o "Sua vez" não são idênticos.** Exemplo: o professor demonstra a gravidade e os alunos implementam o pulo usando a mesma ideia. Isso evita copiar e colar sem pensar.
3. **Checkpoint verificável** pelo próprio aluno, com imagem/GIF do esperado e um **ponto de recuperação** (`aula-2.1-ciclo-2` no repo do projeto base) para quem travou continuar junto com a turma.
4. **Desafios em 3 tipos:** *extensão* (mesmo conceito, contexto novo), *combinação* (junta 2+ conceitos já vistos) e *investigação* (exige ler a documentação). Cada um com critério de aceite e dicas escalonadas (acordeão, como hoje).
5. **Roteiro do professor** em cada ciclo, escondido da visão do aluno: o que demonstrar, o erro que vale cometer de propósito, perguntas para a turma e tempo previsto.

### 5.3 O encontro presencial (D8: 14h–18h, 20 min de intervalo)
Um encontro tem 220 min úteis e cobre **2 aulas** do material (≈ 4 ciclos cada). As 18 aulas do Curso 1, mais a aula de Git, cabem em **9–10 encontros**.

| Horário | Bloco | Duração |
|---|---|---|
| 14:00 | **Retomada:** dúvidas e correção comentada da atividade anterior | 25 min |
| 14:25 | **Aula A:** ciclos 1–4 | 90 min |
| 15:55 | Intervalo | 20 min |
| 16:15 | **Aula B:** ciclos 1–4 | 85 min |
| 17:40 | **Atividade para casa:** apresentação + começar em aula, com o professor por perto | 20 min |

- O **Desafio** de cada aula passa a ser a **atividade entre encontros**. Ela é apresentada no fim do encontro e corrigida na retomada do seguinte. Por isso precisa de **critério de aceite** claro: na retomada, a turma confere junto.
- Começar a atividade ainda em aula (últimos 20 min) garante que todo mundo saia sabendo por onde começar.
- A retomada é parte do conteúdo: mostrar 1–2 soluções diferentes dos alunos ensina mais que a solução "oficial".
- Se um encontro atrasar, **o ciclo 4 da aula B é o amortecedor**. Cada aula precisa marcar qual ciclo pode virar atividade de casa sem quebrar a aula seguinte.

### 5.4 Estudo autônomo (requisito para todo o material)
O mesmo material serve para a aula presencial e para quem estuda sozinho. **Regra:** nada essencial fica só na fala do professor ou só no roteiro do professor.

| O que existe na aula presencial | Equivalente para quem estuda sozinho |
|---|---|
| Demonstração ao vivo | passo a passo escrito + **GIF curto** do resultado. **Gravar as demonstrações da primeira turma** e publicar depois, editadas, como vídeos curtos por ciclo (custo baixo, porque a aula acontece de qualquer jeito) |
| Professor confere o checkpoint | critério observável + GIF do esperado + ponto de recuperação para baixar |
| Correção da atividade na retomada | critério de aceite + dicas progressivas + **solução comentada**, liberada depois da tentativa (acordeão "ver solução") |
| Perguntas à turma | perguntas de verificação **com resposta e explicação** (interativas no HTML) |
| Tirar dúvida com o professor | seção "erros comuns" por aula (os erros da primeira turma alimentam essa seção) + canal de dúvidas (ex.: GitHub Discussions do repositório) |
| Ritmo dado pelo encontro | tempo estimado por aula e por ciclo + "como usar este material sozinho" no index |

**Entrada direta no Curso 2:**
- **Autoavaliação de entrada:** lista de competências do Curso 1 ("sei criar um CharacterBody3D que anda e pula", "sei conectar um signal"...) + uma **tarefa prática curta** sobre o projeto final do Curso 1 (ex.: adicionar um item novo com Area3D e um contador no HUD). Quem fizer sozinho e de forma confortável está pronto.
- O Curso 2 **começa do projeto final do Curso 1**, disponível para download. Assim, quem fez o curso, quem estudou sozinho e quem perdeu o próprio projeto partem do mesmo ponto.

### 5.5 Processo de conversão
1. **Piloto:** converter a Aula 2.1 (já na versão 3D) para o formato de ciclos.
2. **Ensaio cronometrado** do piloto (você dando a aula para si mesmo ou para um colega). Ajustar tempos e o modelo.
3. Só então converter o resto, módulo a módulo, sempre a partir do **projeto de referência pronto** daquele módulo (seção 6.2).

### 5.6 Piloto escrito (F3, 14/12/2026)
Aula 2.1 reescrita em `aulas/modulo-02.html` (branch `v2`), em **3 ciclos** (~75 min): o mundo 3D visto de lado → o corpo e o laço de física → a gravidade. As Aulas 2.2 e 2.3 continuam na versão antiga até a F4. Decisões que valem para as próximas aulas:

- **Ciclo N ↔ tag `aula-X.Y-cN`, sempre.** Um ciclo sem código também ganha commit e tag, para a numeração não se desencontrar. Na 2.1, o ciclo 1 ("Player solto no ar em (2, 3, 0)") virou commit próprio; as tags antigas c1/c2 viraram c2/c3 (o gabarito foi refeito e todos os 31 commits passam nos testes).
- **Abas:** "Aula · Desafio · Resumo". A aba Aula tem a **abertura** (o que funciona no fim + imagem do resultado + link do projeto inicial) e os ciclos; "Prática guiada" deixou de existir, porque ela agora está dentro de cada ciclo.
- **Ponto de recuperação** = zip da tag no GitHub (`.../archive/refs/tags/aula-2.1-c2.zip`). O projeto inicial da aula é o zip de `aula-X.Y-inicio`.
- **Imagens do resultado em WebP animado**, não GIF: `tools/testes/gravar.gd` (no gabarito) grava o `mapa_1` em tempo real e monta o WebP sem programa externo. 1,6 s de queda = 32 quadros, ~490 KB. Ficam em `assets/img/aula-X.Y/`.
- **Realce automático (D9):** highlight.js 11.11.1 hospedado em `assets/vendor/highlight/` (sem CDN, pela rede da universidade). Só realça os blocos com `<code class="language-csharp">`; os blocos antigos, com spans manuais, ficam como estão até serem reescritos.
- **Âncoras por ciclo** funcionando: `modulo-02.html#aula-2.1-ciclo-3` abre a aula e a aba certas (também `#desafio-1`, `#resumo-1`).
- **Estudo autônomo:** perguntas de verificação com resposta (`details.pergunta`), seção "Erros comuns", dicas escalonadas + solução comentada no desafio, e o desafio com **critério de aceite**.
- **"Sua vez" pode criar código que não está na tag** (na 2.1: limite de velocidade de queda). O texto avisa que esse código é do aluno e que nada depende dele.
- **Consistência doc ↔ código** conferida à mão para a 2.1 (os blocos de `Player.cs` são iguais aos arquivos das tags c2 e c3). Vale virar script na F4 (6.3).
- **Armadilha de CSS:** listas com `display: flex` (`.compare-card`, `.objective-list`, `.checklist`) quebram em colunas quando o `<li>` tem `<strong>`/`<code>` soltos. Envolver o texto num `<span>`.

**Falta (com você):** ensaio cronometrado da 2.1 (`?professor` na URL mostra o roteiro) e conferir os passos de interface no editor 4.8 em português ("Anexar Script", "Modelo").

---

## 6. Testes e validação

### 6.1 Spikes técnicos (fazer **antes** de escrever qualquer aula)
Projetos descartáveis, de 1–3 h cada. Cada um responde uma pergunta com sim ou não:

| Spike | Pergunta | Se der errado |
|---|---|---|
| **S1** | `axis_lock_linear_z` segura o `CharacterBody3D` com `MoveAndSlide()`? Colisão em quina/rampa empurra para Z? | zerar Z no script |
| **S2** | GridMap + peças KayKit alinham sem frestas? Peças multicélula (4x2x1) funcionam no GridMap ou viram cenas instanciadas? | terreno só de 1x1/2x2 + plataformas como cenas |
| **S3** | Manequins + animações (mesmo pack) importam com loops corretos e sem root motion? O `material_override` de cor fica bom com a textura? | reexportar do `.blend` (está em `SOURCE`) |
| **S4** | Câmera perspectiva × ortogonal no projetor, e o script de seguir com limites | decidir D2 |
| **S5** | **Girar o mundo 90°** com GridMap e física funcionando (jogador não atravessa nada, colisões coerentes) | rever a proposta do Curso 2 (e a escolha por nodes 3D) **antes** de investir no resto |
| **S6** | Export Windows 4.8/.NET 10: tamanho e tempo de build | ajustar a Aula 5.3 |
| **S8** | `AnimatableBody3D` carrega o `CharacterBody3D` sem tremer? A mola (`spring_pad`) com `Bounce()` dá um pulo controlável? | plataforma móvel via Tween no `Position`. Ajustar a força da mola |
| **S7** | **Projeto de teste do laboratório** (`teste-laboratorio.zip`: cena 3D + script C# + contador de FPS), usado no teste de aceite da TI | — (é entrega, não pergunta) |

### 6.1.1 Resultados (rodados em 14/12/2026, Godot 4.8 + Jolt)
Projeto descartável em `C:\GitHub\TutorialGodot\spikes-v2` (testes sem editor: `Godot_console.exe --headless --path . --fixed-fps 60`; capturas: `-- s4`).

| Spike | Resultado | Consequência para o curso |
|---|---|---|
| **S1** trava do Z | ✅ `AxisLockLinearZ` segura o Z em **0,0000** mesmo injetando 3 m/s em Z, com degrau, bloco, rampa e parede. Sem a trava, o jogador escapa 24,5 m | Plano A confirmado: travar no Inspector. Nada de código extra para o Z |
| **S2** GridMap | ✅ corrida sobre 40 blocos 1×1×1: **0 quadros freados nas frestas**. ⚠️ Com `CellCenterX` ligado, só peças de largura ímpar alinham. As de 2 e 4 ficam 0,5 deslocadas (com o centro desligado, alinham) | GridMap **só com blocos 1×1×1** para o terreno. Plataformas maiores viram **cenas instanciadas** (o que ainda reforça a aula de instâncias) |
| **S3** manequim + animações | ✅ 0 trilhas sem alvo, sem root motion, a animação mexe os ossos. ⚠️ **Nenhuma animação vem com loop**. O manequim tem **2,2 m** de altura (≈ 2 blocos) | O projeto base já vem com loop configurado na importação (Idle, Running, Jump_Idle). Cápsula ≈ raio 0,4 × altura 2,0. Calibrar o pulo para a escala de blocos |
| **S4** câmera | ✅ **perspectiva FOV 35°**, **frontal reta** (sem inclinação) (capturas em `capturas/`). Na ortogonal, o fundo perde a escala e parece colado na frente | **D2 decidida**: perspectiva FOV 35°, visão frontal reta, câmera a ~18 m (com o personagem em 60%). Vistas em ângulo só no Curso 2 |
| **S5** girar o mundo | ✅ trocar as travas (Z livre, X travado), o eixo de movimento e girar a câmera 90° com Tween: o jogador anda no novo eixo, **110/110 quadros no chão**, X parado em 0,0000 | O Curso 2 é viável. Os nodes 3D ficam justificados |
| **S8** plataforma e mola | ✅ plataforma móvel horizontal e elevador: **desvio acumulado 0,000 m** após 2 ciclos, nunca sai do chão. Mola com força 12: sobe 3,70 m (teoria: 3,60) | `AnimatableBody3D` movida no `_PhysicsProcess` funciona sem truques. A física da mola bate com v²/2g, o que dá um bom momento de "física da escola" na aula |
| **S6** export Windows *(F1)* | ✅ release x86_64 com templates mono 4.8: build C# 2,7 s + export **19,6 s**. Saída: `Plataforma.exe` + `data_Plataforma_windows_x86_64/` = **193 arquivos, 184 MB** (73 MB em zip), com o runtime .NET 10 embutido. Roda a cena, C# ok, 240 fps (RTX). ⚠️ **Sem `.sln` o export falha** ("no solution file was found"), e sem a pasta `data_*` o jogo abre sem C# | O projeto base passa a trazer `Plataforma.sln`. Aula 5.3: o jogo é **a pasta inteira**, não só o `.exe` (zipar a pasta); os templates mono 4.8 têm 1,1 GB, então no laboratório eles vêm pré-instalados (já está na solicitação à TI) |
| S7 | pendente: só depois da aprovação (F6) | — |

**Achados visuais das capturas:**
- O manequim original é **azul** e se confunde com o terreno azul → recolorir a textura do jogador (tarefa A9).
- Os pivôs das peças não são uniformes: as plataformas têm o pivô na base, e o `spikeblock` tem no centro (ele afunda no chão) → as cenas prontas do projeto base padronizam o pivô na base (A4).
- O fundo precisa de mais cuidado do que "peças soltas em Z negativo": na captura, o horizonte marrom aparece. Pede um plano de fundo de verdade (céu, névoa ou um "chão" distante) (A5).

### 6.2 Projeto de referência ("gabarito")
- Construir o jogo **inteiro** seguindo as aulas ao pé da letra, com **tag git por aula/ciclo** (`aula-2.1-inicio`, `aula-2.1-ciclo-2`, `aula-2.1-fim`...).
- Ele vira, ao mesmo tempo, o teste das aulas, a fonte dos trechos de código e os pontos de recuperação (5.2-3).
- O **projeto base v2** que o aluno baixa = a tag de início do Módulo 02 (cenas prontas, sem scripts, como hoje).

#### 6.2.1 Gabarito construído (F2, 14/12/2026)
Branch `gabarito` do repositório starter, em cima da `v2` (publicada no GitHub, com as tags). Um commit por ciclo, com tag `aula-X.Y-cN`; cada aula tem também `aula-X.Y-inicio` e `aula-X.Y-fim`; `curso-1-fim` = jogo completo. O ciclo **é** o ponto de recuperação, então este mapa vira o esqueleto dos ciclos na F3/F4:

| Aula | Ciclos com código (tag `-cN`) |
|---|---|
| 2.1 Física | c1 Player solto no ar em (2, 3, 0) (sem código) · c2 script + laço `_velocity`/`MoveAndSlide` · c3 gravidade (Y para cima) |
| 2.2 Input | c1 ações `move_left/right` + movimento em X · c2 ação `jump` + pulo do chão |
| 2.3 Personagem | c1 girar o modelo (±90° em Y, no lugar do FlipH) · c2 animação por estado (idle/run/jump/fall) + blend 0,15 s |
| 3.1 Mundo | c1 pintar no GridMap (escadinha com bloco decorado) |
| 3.2 Câmera | c1 `CameraFollow` com Lerp no `_PhysicsProcess` · c2 limites (Clamp) |
| 3.3 Luz e profundidade | c1 pilares a meia distância (Z negativo) |
| 4.1 Coletáveis | c1 diamante vira `Area3D` e gira · c2 `body_entered` + grupo `player` + `QueueFree` · c3 instâncias pela fase |
| 4.2 Perigos e checkpoint | c1 espinhos → `TakeDamage` → `Respawn` · c2 invencibilidade (Timer) + `hurt` + piscar · c3 bandeira de checkpoint + `KillZone` |
| 4.3 Plataformas que agem | c1 mola → `Bounce(força)` · c2 plataforma móvel `AnimatableBody3D` + `AnimationPlayer` (sem código) |
| 5.1 HUD | c1 `GameManager` (autoload, signals) · c2 HUD com ícones, nomes únicos (`%`) |
| 5.2 Game loop | c1 sem vidas → `death` + `async/await` → tela de fim + `Reset` · c2 chegada → `victory` → vitória (mesma `EndScreen`) |
| 5.3 Export | c1 preset Windows (sem `tools/`) + `build/` no `.gitignore` |
| 6.1 Menus | c1 menu principal como cena inicial · c2 pausa (Esc, `process_mode` Always) |
| 6.2 Opções | c1 tela de opções que salva `user://settings.cfg` · c2 autoload `Settings` que carrega |
| 6.3 Polimento | c1 `SceneTransition` (fade) em todas as trocas · c2 `RemapButton` |

**Testes (6.3 deste plano, já implementados):** `tools/testes/comportamento.gd` (24 testes que se autodetectam: em cada tag, o que ainda não existe é "pulado") e `tools/testes/rodar.ps1` (worktree por tag → `dotnet build` → import → testes; falha também com qualquer `ERROR` no console). Resultado: **todos os 30 commits distintos passam**. Capturas: `captura.gd` (fase) e `captura_telas.gd` (menus). Exportação do jogo completo conferida (193 arquivos, 184 MB, abre sem erros).

**Decisões e achados (viram conteúdo das aulas):**
- **Física calibrada:** velocidade 5, pulo 11,5 (≈3,3 m), gravidade 20, mola 18 (≈8 m). A fase do projeto base foi ajustada para isso (vão de 6 com pedras, patamar em x=37, plataformas em (20,2) e (52,5;6), vão de 7 só com a plataforma móvel) e dois testes de *level design* travam essas distâncias.
- **Nomes:** classes C# em inglês (como na v1: `Player`, `Diamond`, `GameManager`), cenas e nodes em português (`mapa_1`, `Diamantes`, `Bandeira1`).
- **Erros de propósito para as demonstrações** (todos aconteceram de verdade na construção):
  - export de node (`[Export] Node3D Target`) sem atribuir no Inspector → `NullReferenceException` a cada quadro (3.2);
  - animar a **raiz** da plataforma móvel faz todas as instâncias irem para o mesmo lugar → por isso o `Corpo` animado fica dentro de um `Node3D` (4.3);
  - `KillZone` que só chama `TakeDamage`: invencível, o jogador cai para sempre → precisa do `Respawn` sempre (4.2);
  - HUD que não se desinscreve do autoload no `_ExitTree` → erro ao trocar de cena (5.1);
  - `async void` que troca de cena depois do `await` sem conferir `IsInsideTree()` (5.2).
- **Espinhos de chão:** o modelo é um bloco; ganhou base sólida (`StaticBody3D`) e a área de dano só nas pontas, senão o jogador atravessa o bloco.
- **Plataforma móvel por AnimationPlayer** carrega o jogador com desvio de ~0,03 m (o script do S8 dava 0); aceitável e evita código na 4.3.

### 6.3 Testes automatizados
- **Compilação** de cada tag (`dotnet build`): garante que todo ponto de recuperação compila.
- **Smoke test headless** por tag: abre a cena principal, roda N segundos e falha se houver erro no console. Dá para reaproveitar o padrão do `teste-headless` do tiny-swords (script `extends SceneTree` + `run.sh`).
- **Testes de comportamento** em pontos-chave (headless + hooks): o jogador cai e para no chão, o pulo alcança a altura X, o Z permanece 0 depois de 10 s de input aleatório, o diamante incrementa o placar, o espinho tira uma vida e o jogador renasce no checkpoint, a mola lança acima de uma altura mínima.
- **Consistência doc ↔ código:** script que extrai os blocos `code-block` do HTML e compara com os arquivos do gabarito na tag da aula. Isso pega o caso clássico de corrigir o código e esquecer o texto.
- **Links:** verificador de links quebrados (documentação do Godot 4.8, releases).

### 6.4 Validação humana
- [ ] Ensaio cronometrado de cada aula (pelo menos as do Módulo 01–02 com outra pessoa no papel de aluno).
- [ ] Checklist por aula: o GIF do checkpoint bate com o resultado, os passos de UI conferem no 4.8, o tempo cabe no slot da aula e o desafio tem critério de aceite.

---

## 7. Melhorias no HTML (item 4)

### 7.1 Infraestrutura (fazer primeiro: barateia todo o resto)
1. **CSS e JS compartilhados.** Hoje cada módulo repete ~400 linhas de `<style>` e o `switchTab`. Extrair para `assets/curso.css` e `assets/curso.js`. Sem isso, o novo componente de ciclos teria que ser colado em 6 arquivos.
2. **Componente de ciclo** (Conceito / Demonstração / Sua vez / Checkpoint) com estilo próprio para cada etapa. Substitui as abas, ou as abas passam a ser só "Aula · Desafio · Resumo".
3. **Modo professor:** botão (ou `?professor` na URL) que revela o roteiro de demonstração, os tempos e os erros de propósito. Os alunos veem a mesma página sem essas notas.
4. **Modo apresentação:** fonte maior e uma coluna só, para o projetor durante a demonstração.
5. **Botão "copiar"** nos blocos de código.
6. **Realce de sintaxe automático** (highlight.js/Prism com C#) no lugar dos `<span class="kw">` manuais (186 + 150 + 114 spans hoje). Menos trabalho e menos erro na reescrita. Alternativa: manter o manual se você quiser controle total do realce.

### 7.2 Para o aluno
7. **Progresso salvo** (localStorage): marcar checkpoints concluídos, com barra de progresso por módulo no index.
8. **GIF/vídeo curto do resultado esperado** em cada checkpoint e na abertura da aula. Para quem não está vendo o projetor, é o maior ganho.
9. **Botões de recuperação** ("baixar o projeto neste ponto") ligados às tags do gabarito.
10. **Âncoras por ciclo** (`modulo-02.html#aula-2.1-ciclo-3`), para mandar link direto no chat da aula.
11. **Glossário** (node, cena, instância, signal, Vector3...) com tooltip na primeira ocorrência.
12. **Diagrama de eixos 3D** reutilizável: X/Y em destaque e Z apagado/"travado". Ele evolui no Curso 2 com o Z aceso.

### 7.3 Index
13. Hero: "Plataforma 2D" → algo como **"Plataforma com cara de 2D, feito em 3D"**. Atualizar a descrição, o "o que você vai construir" e a imagem/GIF do jogo final (hoje não há nenhuma imagem).
14. **Trilha visual** dos dois cursos: Curso 1 completo e Curso 2 como "próxima etapa", com a autoavaliação de entrada entre eles.
15. Seção de **pré-requisitos e instalação** (Godot 4.8 .NET, .NET 10, VS Code) acessível do index.
16. Créditos dos assets (KayKit, CC0).

### 7.4 Qualidade
17. **Acessibilidade das abas:** hoje são `<button onclick>` sem `role="tab"`/`aria-selected`. Corrigir, junto com contraste e `alt` nos diagramas. Isso também prepara os módulos de Design Universal.
18. **Fontes locais** em vez de Google Fonts, se o laboratório tiver internet instável.
19. Data de "atualizado em" junto da de "criado em" no rodapé.

---

## 8. Sequência de trabalho (sem data fixa)

Não há data de curso: a sequência abaixo vai até o material **pronto para submeter à universidade**. Os prazos em semanas são estimativas de esforço, não compromissos de calendário.

| Fase | Esforço | Entrega | Termina quando |
|---|---|---|---|
| **F0 Fundação** | ~1 sem. | extrair o 4.8 · spikes S1, S3, **S5** (o maior risco primeiro), S8 · tag `curso-v1-2d` nos dois repos (preserva a versão atual) | as perguntas dos spikes têm resposta |
| **F1 Assets e infraestrutura** | ~2 sem. | spikes S2, S4 · A2–A6 · infra HTML (7.1 itens 1–2) | o projeto base v2 abre no 4.8 com a fase montada |
| **F2 Gabarito** | ~2 sem. | jogo completo com tags por aula/ciclo + testes automatizados (6.2, 6.3) | todas as tags compilam e passam no smoke test |
| **F3 Piloto** | ~1 sem. | Aula 2.1 em ciclos + ensaio cronometrado · ajustes no modelo | o modelo de ciclo está estável |
| **F4 Reescrita** | ~6 sem. | Módulos 01 → 06 (≈ 1 módulo por semana) + aula de Git · index (7.3) | as 19 aulas passam no checklist 6.4 |
| **F5 Fechamento** | ~1 sem. | ensaio geral · release `v2.0-base` · proposta do curso para a universidade | proposta submetida |
| **F6 Laboratório** | após aprovação | projeto de teste (S7) · enviar a solicitação à TI com a data da 1ª aula | teste de aceite aprovado nas máquinas |
| **F7 Primeira turma** | — | gravar as demonstrações, anotar os "erros comuns" | — |
| **F8 Pós-turma** | — | editar vídeos, completar o material de estudo autônomo · planejar o **Curso 2** | — |

Total até a submissão: **~13 semanas de trabalho**. A primeira publicação do material novo (release `v2.0-base`) acontece na F5, e não antes, para os links `releases/latest` das aulas atuais não quebrarem.

---

## 9. Riscos

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Laboratório sem o software funcionando no dia (NuGet bloqueado, driver genérico, congelamento apagando projetos) | Média | **Alto** | [documento de solicitação à TI](https://claude.ai/artifact/MUdnLQFxncF3j8Gw2KFhVt) com teste de aceite em 8 passos + projeto de teste (S7). Os laboratórios têm GPU (D7) |
| Rotação do mapa inviável/feia com GridMap | Média | Alto | S5 na fase F0 |
| Carga cognitiva de 3D (Vector3, viewport 3D) assusta iniciantes | Média | Médio | vista frontal ortogonal, Z travado, diagrama com Z apagado, "ignore o Z por enquanto" como mantra |
| One-way inexistente em 3D quebra o gancho da Aula 3.1 | Certa | Baixo | D3 |
| Animações não casarem com o manequim | Baixa | Médio | S3. Mesmo pack, risco baixo; plano B: reexportar do `.blend` |
| Escopo crescer sem data para segurar (sempre dá para melhorar mais um pouco) | Média | Médio | critério "termina quando" de cada fase (seção 8). Itens 7.2/7.3 não essenciais podem ficar para depois da primeira turma |
| Links `releases/latest` antigos passarem a baixar o projeto v2 | Certa | Baixo | publicar a v2 só junto com as aulas novas; tag `curso-v1-2d` para a versão antiga |

---

## 10. Decisões pendentes (preciso da sua resposta antes de começar)

| # | Decisão | Minha recomendação |
|---|---|---|
| ~~D1~~ | Personagem jogável | ✅ **Decidido (14/12):** manequim médio. O grande fica para o inimigo do Curso 2 |
| ~~D2~~ | Câmera perspectiva × ortogonal | ✅ **Decidido pelo S4 (14/12):** perspectiva FOV 35°. Capturas em `spikes-v2/capturas/` |
| ~~D3~~ | Plataforma one-way (gancho da Aula 3.1) | ✅ **Decidido (14/12):** **tirar da 3.1**. Plataformas são sólidas, e "atravessar por baixo" vira **desafio** no Módulo 04 (alternar camadas/máscaras de colisão conforme `Velocity.Y > 0`) |
| ~~D4~~ | Paleta | ✅ **Decidido (14/12):** neutral = terreno, yellow = coletável, red = perigo, blue = interativo (seção 3.3) |
| D5 | Estilo da rotação do mapa | adiado para o Curso 2. Recomendação: **"virar o mundo 90°"** (não o estilo Fez), validado no S5 |
| ~~D6~~ | Repo do projeto base | ✅ **Decidido (14/12):** mesmo repo (`godot-tutorial-starter`), tags `v2.x-base`. A v1 fica preservada pela tag `curso-v1-2d` |
| ~~D7~~ | Hardware do laboratório | ✅ **Decidido (14/12):** laboratórios com GPU. Falta enviar a solicitação de instalação à TI (documento pronto) |
| ~~D8~~ | Duração do encontro | ✅ **Decidido (14/12):** 14h–18h, 20 min de intervalo, atividade no fim e dúvidas no início (seção 5.3) |
| ~~D11~~ | Datas | ✅ **Decidido (14/12):** sem data. Montar e testar primeiro, depois submeter à universidade. A proposta deve pedir **9–10 encontros** de 14h–18h (seção 5.3). A solicitação à TI sai depois da aprovação (fase F6) |
| ~~D12~~ | Congelamento dos laboratórios | ✅ **Decidido (14/12):** alunos guardam os projetos no GitHub ou em outra nuvem. O Git virou software obrigatório e ganhou uma aula |
| ~~D13~~ | Escopo | ✅ **Decidido (14/12):** Curso 1 (Módulos 01–06) primeiro. Curso 2 (girar o mapa, inimigos e técnicas avançadas) depois, com o Curso 1 como pré-requisito. Material próprio para estudo autônomo |
| ~~D15~~ | Papel deste material | ✅ **Decidido (15/12):** Trilha Godot, à parte das 40 h. O curso é de UX e design universal sobre o protótipo pronto (seção 0). **Módulos 01 e 02 obrigatórios** antes do curso; 03 a 06 recomendados. O site destaca os dois grupos e os 8 encontros |
| ~~D16~~ | Papéis nas equipes | ✅ **Decidido (15/12):** a equipe pode dividir as responsabilidades no projeto, mas todos aprendem e praticam tudo |
| ~~D9~~ | Realce de sintaxe | ✅ **Decidido (14/12):** automático (highlight.js) |
| ~~D14~~ | Tamanho do personagem | ✅ **Decidido (14/12):** manequim a **60%** (≈ 1,3 m, pouco mais de 1 bloco), com a câmera a ~18 m. A fase é desenhada em blocos inteiros (degrau de 1, buraco de 2, pulo de ~3). Captura: `spikes-v2/capturas/tamanho_60pct_1.3m_camera_perto.png` |
| ~~D10~~ | Inimigos no Curso 1? | ✅ **Decidido (14/12):** não. O Módulo 04 vira "Coletáveis e obstáculos" (espinhos, checkpoint, mola, plataforma móvel). Inimigos vão para o Curso 2 |
