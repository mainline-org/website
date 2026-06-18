export const defaultLocale = "en";

export const localeCodes = ["en", "zh", "es"] as const;
export type Locale = (typeof localeCodes)[number];

export const locales: Record<Locale, {
  label: string;
  shortLabel: string;
  htmlLang: string;
  hreflang: string;
}> = {
  en: {
    label: "English",
    shortLabel: "EN",
    htmlLang: "en",
    hreflang: "en",
  },
  zh: {
    label: "中文",
    shortLabel: "中文",
    htmlLang: "zh-CN",
    hreflang: "zh-CN",
  },
  es: {
    label: "Español",
    shortLabel: "ES",
    htmlLang: "es",
    hreflang: "es",
  },
};

export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) {
    return normalized;
  }
  return `/${locale}${normalized === "/" ? "/" : normalized}`;
}

export const uiCopy: Record<Locale, {
  skip: string;
  primaryNav: string;
  homeLabel: string;
  github: string;
  language: string;
  nav: {
    docs: string;
    spec: string;
    blog: string;
    compare: string;
    hub: string;
  };
  footer: {
    tagline: string;
    product: string;
    writing: string;
    hub: string;
    install: string;
    eval: string;
    glossary: string;
    changelog: string;
    pricing: string;
    sessionMemory: string;
    repoMemoryEssay: string;
    designPartners: string;
  };
}> = {
  en: {
    skip: "Skip to content",
    primaryNav: "Primary navigation",
    homeLabel: "Mainline home",
    github: "GitHub",
    language: "Language",
    nav: {
      docs: "Docs",
      spec: "Spec",
      blog: "Blog",
      compare: "Compare",
      hub: "Hub",
    },
    footer: {
      tagline: "Git-native memory for coding agents.",
      product: "Product",
      writing: "Writing",
      hub: "Hub",
      install: "Install",
      eval: "Agent Memory Eval",
      glossary: "Glossary",
      changelog: "Changelog",
      pricing: "Pricing",
      sessionMemory: "Session memory",
      repoMemoryEssay: "Repo memory essay",
      designPartners: "Design partners",
    },
  },
  zh: {
    skip: "跳到正文",
    primaryNav: "主导航",
    homeLabel: "Mainline 首页",
    github: "GitHub",
    language: "语言",
    nav: {
      docs: "文档",
      spec: "规范",
      blog: "博客",
      compare: "对比",
      hub: "Hub",
    },
    footer: {
      tagline: "给 coding agents 用的 Git 原生项目记忆。",
      product: "产品",
      writing: "文章",
      hub: "Hub",
      install: "安装",
      eval: "Agent Memory Eval",
      glossary: "术语表",
      changelog: "更新日志",
      pricing: "价格",
      sessionMemory: "Session memory",
      repoMemoryEssay: "Repo memory 文章",
      designPartners: "设计伙伴",
    },
  },
  es: {
    skip: "Saltar al contenido",
    primaryNav: "Navegación principal",
    homeLabel: "Inicio de Mainline",
    github: "GitHub",
    language: "Idioma",
    nav: {
      docs: "Docs",
      spec: "Spec",
      blog: "Blog",
      compare: "Comparar",
      hub: "Hub",
    },
    footer: {
      tagline: "Registros de intención nativos en Git para agentes.",
      product: "Producto",
      writing: "Lecturas",
      hub: "Hub",
      install: "Instalar",
      eval: "Agent Memory Eval",
      glossary: "Glosario",
      changelog: "Changelog",
      pricing: "Precios",
      sessionMemory: "Memoria de sesión",
      repoMemoryEssay: "Ensayo sobre memoria del repo",
      designPartners: "Design partners",
    },
  },
};

export const homeCopy = {
  en: {
    metaTitle: "Mainline - Git for the AI era",
    metaDescription: "Mainline lets agents save developer intent and decisions alongside code in Git, giving teams Git-native collaboration for engineering judgment.",
    ogTitle: "Mainline: Git for the AI era",
    ogDescription: "Save agent decisions alongside code in Git.",
    twitterTitle: "Mainline: Git for the AI era",
    twitterDescription: "Do not store transcripts. Do not invent a memory service. Put durable engineering judgment back in the repo.",
    eyebrow: "Git-native intent records",
    heading: "Git for the AI era.",
    lede: "Mainline lets agents automatically save developer intent and decisions alongside code in your Git repo.",
    primaryCta: "See setup",
    secondaryCta: "Read the essay",
    install: "Install",
    installAria: "Install command",
    visualAria: "Mainline context preview",
    terminalSnippet: `$ mainline preflight --json
# Read repo history, decisions, and risks first

$ mainline start "Clean up old export"
$ mainline append "Keep legacy CSV until customer migration finishes"
$ mainline seal
# Write this judgment back to Git`,
    intentCard: {
      label: "Data stored in your Git repo",
      title: "Git-native workflow",
      rows: [
        ["Stored as", "Git refs and notes"],
        ["Collaboration", "fetch, branch, merge"],
        ["Read/write", "agents use Git automatically"],
      ],
    },
    wedge: {
      eyebrow: "Core position",
      heading: "Not another memory system. Git carries agent memory.",
      paragraphs: [
        "Code history already lives in Git. Mainline puts each agent's important engineering judgment into the same collaboration base.",
        "Teams do not need to save entire conversations or invent a separate shared service. Agents read historical judgment from Git, finish the work, then write the new judgment back to Git.",
      ],
      cards: [
        ["Agent is about to edit", "It first reads why this part of the code exists."],
        ["Git syncs judgment", "Teammates, branches, and forks get the same decision history."],
        ["Review starts with intent", "Reviewers no longer infer what the agent meant from a diff alone."],
      ],
    },
    metrics: [
      ["Record", "Agent intent, tradeoffs, and no-go zones are saved with code."],
      ["Sync", "Team members get the same decision history through Git."],
      ["Avoid", "Future agents see old traps and high-risk boundaries before editing."],
    ],
    preview: {
      decisionLedger: {
        heading: "Mainline does not record code or AI conversations. It records the developer intent and key decisions agents distill from the work.",
        intro: "Chat logs are too long, PR descriptions come too late, and code comments are too local. Mainline compresses the engineering judgment future agents need into intent records inside the repo.",
        rows: [
          ["Repeated dead ends", "Do not repeat abandoned routes", "Tried-and-abandoned approaches may never show up in code. Mainline records them, so the next agent sees the trap before walking into it."],
          ["Live conflict detection", "Find logic conflicts before Git conflicts", "Another agent may have changed product logic and produced an intent before opening a PR. Other agents can see that intent early and avoid the conflict from the start."],
          ["High-risk code traps", "Read module constraints before editing", "Some code looks odd and comments are incomplete. Mainline tells agents the explicit constraints each module carries."],
          ["Review behind intent", "From reading code to reading intent", "Reviewers see not just the code diff, but the implementer's original goal, reasoning path, and key decisions."],
        ],
      },
      gitNative: {
        heading: "Collaborate on agent decisions the way you collaborate on code.",
        intro: "Mainline reuses Git's mature collaboration model. No new memory database, no platform lock-in, and no need to put every agent transcript into the repo.",
        cards: [
          ["Fetch", "Receive sealed intents from the team and other agents."],
          ["Branch", "Record this task's goal, pivots, and validation on the current branch."],
          ["Merge", "Bind merged commits to the decisions that produced them."],
          ["Fork", "External contributors can bring their own intents into upstream review."],
        ],
      },
      agentOperated: {
        heading: "Operated entirely by agents.",
        text: "Mainline uses agent hooks, skills, and the CLI to read and write intent. Users keep their existing AI coding workflow: ask for work, inspect the diff, and review as usual.",
        items: [
          ["Agent hooks", "Bring repo intents into context at task start and before handoff."],
          ["Skill", "Teach different agents when to read, when to write, and when to stop for human judgment."],
          ["CLI", "Writes intents into Git refs and notes, then collaborates through fetch, branch, and merge."],
        ],
      },
    },
    selfHub: {
      eyebrow: "Self-dogfood",
      heading: "Mainline publishes its own live intent Hub.",
      text: "This is the Mainline Hub generated by the Mainline project itself, showing real intent records from day-to-day development. After your project adopts Mainline, it can use the same view to inspect historical decisions, risks, and work in progress.",
      cta: "Open the live Hub",
      aria: "Live Mainline Hub statistics",
      live: "Live static snapshot",
      updated: "Updated",
      pendingLabel: "Waiting for CI export",
      pendingText: "The homepage still builds without Hub data. The live dashboard appears after the scheduled export writes public/hub/data/intents.json.",
      insights: {
        heading: "What the Hub helps you see",
        decisions: {
          label: "Historical decisions",
          text: "{count} merged intents explain why the code became what it is now.",
        },
        constraints: {
          label: "Risks and constraints",
          text: "{count} risk and constraint signals help agents avoid known traps before editing.",
        },
        work: {
          label: "Work in progress",
          text: "{count} proposed intents show what the team and agents are currently moving forward.",
        },
      },
      stats: {
        intents: "intents",
        proposed: "proposed",
        merged: "merged",
        constraints: "constraints",
        files: "files",
        actors: "actors",
      },
    },
    failure: {
      eyebrow: "The failure mode",
      heading: "Reasonable code. Wrong historical reason.",
      paragraphs: [
        "A coding agent can grep the repo, inspect a TODO, and finish the half-built Redis queue. That may still be the wrong move if the team already abandoned Redis because replication lag caused duplicate billing events.",
        "Code search tells agents what exists now. Mainline records the decision memory that explains what should not be repeated.",
      ],
    },
    features: [
      ["Pre-edit memory", "Agents read relevant decisions, risks, constraints, and anti-patterns before non-trivial edits."],
      ["Review intent", "Reviewers compare the implementation against the stated why instead of inferring intent backward from a diff."],
      ["Intent governance", "Teams can see coverage gaps, low-quality sealed intents, risky changes, and overlapping in-flight work."],
      ["Long-term memory", "Future maintainers know which approaches were tried, abandoned, superseded, accepted, or pinned to commits."],
    ],
    workflow: {
      eyebrow: "Agent loop",
      heading: "Read prior intent. Make the change. Record new intent.",
      steps: [
        ["mainline context --current --json", "Retrieve repo memory before edits."],
        ["mainline start \"Add JWT auth\"", "Claim a real unit of work."],
        ["mainline append \"Implemented middleware\"", "Record decisions, pivots, and risks."],
        ["mainline seal", "Preserve the durable decision record."],
      ],
    },
    audiences: [
      ["For solo builders", "If today's agent abandons a plan, another agent three weeks later should know why."],
      ["For teams", "Turn agent progress, historical constraints, and review logic into repo facts everyone can fetch."],
    ],
    choices: {
      eyebrow: "Our choices",
      heading: "Built for repo memory, not productivity surveillance.",
      cards: [
        ["Intent, not transcript", "Mainline records durable engineering intent, not every token of an AI session."],
        ["Pre-edit, not post-hoc", "The important moment is before an agent revives an abandoned path."],
        ["Repo-owned, not vendor-owned", "Memory lives with the repo so teams can change agents without losing context."],
        ["Git-native, not SaaS-only", "Refs and notes are the system of record; hosted layers can come later."],
        ["Agent-agnostic", "Codex, Claude Code, Cursor, Copilot, Windsurf, internal agents: the protocol should survive tool churn."],
        ["Review context", "Mainline helps reviewers verify intent; it is not a developer leaderboard."],
      ],
    },
    cta: {
      eyebrow: "Public alpha",
      heading: "Code goes in Git. Agent judgment should too.",
      text: "Mainline is for teams already using agents in real engineering workflows and starting to worry about broken context. Feedback is very welcome.",
      github: "View on GitHub",
      designPartner: "Become a design partner",
    },
  },
  zh: {
    metaTitle: "Mainline - 让 agent 的决策历史进入 Git",
    metaDescription: "Mainline 把 agent 的意图、取舍、废弃路径和风险记录进 Git，让团队像协作代码一样协作项目判断。",
    ogTitle: "Mainline：把 agent 决策历史放进 Git",
    ogDescription: "让 agent 的意图、取舍、废弃路径和风险跟代码一起被 Git 保存和协作。",
    twitterTitle: "Mainline：让 agent 的决策历史进入 Git",
    twitterDescription: "不存一堆聊天记录，不另建记忆服务。把该记住的工程判断放回 repo。",
    eyebrow: "Git 原生意图记录",
    heading: "AI 时代的 Git",
    lede: "Mainline 让 Agent 自动把开发者的意图和决策随着代码一起保存到 Git 仓库。",
    primaryCta: "看接入方式",
    secondaryCta: "读完整文章",
    install: "安装",
    installAria: "安装命令",
    visualAria: "Mainline context 预览",
    terminalSnippet: `$ mainline preflight --json
# 先读 repo 里的历史决策和风险

$ mainline start "清理旧导出"
$ mainline append "保留 legacy CSV 到客户迁移完成"
$ mainline seal
# 把这次判断写回 Git`,
    intentCard: {
      label: "数据存储于 Git repo",
      title: "Git 原生工作流",
      rows: [
        ["保存在", "Git refs 和 notes"],
        ["协作方式", "fetch、branch、merge"],
        ["读写方式", "agent 全自动从 Git 读写"],
      ],
    },
    wedge: {
      eyebrow: "核心定位",
      heading: "不是再造一个记忆系统，而是让 Git 承载 agent 记忆。",
      paragraphs: [
        "代码的历史已经由 Git 保存。Mainline 做的是把 agent 每一次重要工程判断也放进同一个协作底座。",
        "团队不需要保存整段对话，也不需要发明一套单独的共享服务。agent 读 Git 里的历史判断，完成工作后再把新的判断写回 Git。",
      ],
      cards: [
        ["Agent 准备动手", "它先读到这块代码以前为什么这样写。"],
        ["Git 同步判断", "同事、分支和 fork 都能拿到同一份决策历史。"],
        ["Review 先看意图", "reviewer 不再只从 diff 里倒推 agent 到底想干什么。"],
      ],
    },
    metrics: [
      ["记录", "agent 的意图、取舍和禁区随着代码一起保存。"],
      ["同步", "团队成员通过 Git 拿到同一份决策历史。"],
      ["规避", "未来 agent 改代码前先看到旧坑和高风险边界。"],
    ],
    preview: {
      decisionLedger: {
        heading: "Mainline 不会记录代码、AI 对话，记录的是 agent 提取精炼的开发者意图、关键决策。",
        intro: "聊天记录太长，PR 描述太晚，代码注释太局部。Mainline 把未来 agent 真正需要继承的工程判断压成 repo 里的 intent record。",
        rows: [
          ["重复错误路径", "不再重复已经放弃的路线", "已经尝试并最终放弃了的方案不会体现在代码里，但 mainline 会记录，下一次 agent 再走到这里时，会发现曾经踩过的坑。"],
          ["实时冲突检测", "在 Git conflicts 之前发现逻辑冲突", "别人的 agent 已经改了某块产品逻辑，虽然还没提 PR，但已经产生了 intent，其它 agent 也能实时发现并从一开始就避免冲突。"],
          ["高风险代码陷阱", "编辑前先读禁区", "某段代码看起来很奇怪，注释也没有很全面，但 mainline 会告诉 agent 项目每个模块明确的约束是什么。"],
          ["review 背后意图", "从看代码到看意图", "reviewer 看到的不只是代码 diff，而是实现者的原始目标，思考路径、关键决策。"],
        ],
      },
      gitNative: {
        heading: "像协作代码一样协作 agent 的决策。",
        intro: "Mainline 复用 Git 已经成熟的多人协作模型。没有新的记忆数据库，没有平台锁定，也不用把每个 agent 的完整会话搬进仓库。",
        cards: [
          ["Fetch", "拿到团队和其他 agent 已经 sealed 的 intent。"],
          ["Branch", "在当前分支记录这次任务的目标、转向和验证。"],
          ["Merge", "把合并进 main 的 commit 和当时的决策记录绑定。"],
          ["Fork", "外部贡献者也能带着自己的 intent 进入 upstream review。"],
        ],
      },
      agentOperated: {
        heading: "完全由 agent 自己操作。",
        text: "Mainline 通过 Agent hooks、skill 和 CLI 机制实现读写 intent。用户继续沿用原来的 AI coding 工作流，提需求、看 diff、做 review 都不受影响。",
        items: [
          ["Agent hooks", "在任务开始和提交前，把 repo 里的 intent 带进上下文。"],
          ["Skill", "告诉不同 agent 什么时候读、什么时候写、什么时候停下来让人判断。"],
          ["CLI", "负责把 intent 写进 Git refs 和 notes，并跟随 fetch、branch、merge 协作。"],
        ],
      },
    },
    selfHub: {
      eyebrow: "自举证明",
      heading: "Mainline 会把自己的 intent Hub 发布出来。",
      text: "这是 Mainline 项目自己生成的 Mainline Hub，展示真实开发过程中留下的 intent 记录。你的项目接入后，也能用同样的方式查看历史决策、风险和正在进行的工作。",
      cta: "打开实时 Hub",
      aria: "Mainline 实时 Hub 统计",
      live: "静态实时快照",
      updated: "更新时间",
      pendingLabel: "等待 CI 导出",
      pendingText: "即使本地没有 Hub 数据，首页也可以正常构建。定时任务写入 public/hub/data/intents.json 后，这里会显示真实 dashboard。",
      insights: {
        heading: "Hub 会帮你看到什么",
        decisions: {
          label: "历史决策",
          text: "{count} 个已合并 intent，说明代码为什么变成现在这样。",
        },
        constraints: {
          label: "风险与约束",
          text: "{count} 条风险/约束，提醒 agent 改动前先避开旧坑。",
        },
        work: {
          label: "正在进行的工作",
          text: "{count} 个 proposed intent，展示团队和 agent 当前在推进什么。",
        },
      },
      stats: {
        intents: "intents",
        proposed: "proposed",
        merged: "merged",
        constraints: "constraints",
        files: "files",
        actors: "actors",
      },
    },
    failure: {
      eyebrow: "核心失败模式",
      heading: "Agent 写出了合理代码，却踩中了错误历史。",
      paragraphs: [
        "coding agent 可以 grep repo、看到 TODO，然后补完一个半成品 Redis queue。但如果团队已经因为 replication lag 造成重复 billing events 而放弃 Redis，这次看似合理的修复就是错的。",
        "代码搜索只能告诉 agent 现在有什么。Mainline 记录的是团队已经付过学费的经验：哪些路走不通，哪些东西不能轻易动，哪些功能只是看起来过时。",
      ],
    },
    features: [
      ["避免重复旧错", "废弃方案、失败实验和 reviewer 禁区会在 agent 编辑前出现。"],
      ["防止修过时功能", "agent 能看到某块代码是历史兼容、迁移残留，还是已经被新决策替代。"],
      ["团队快速同步", "新人、reviewer 和另一个 agent 都能从 Git 里读到当前项目判断。"],
      ["Review 看懂动机", "每个重要 diff 都能追到它背后的目标、取舍、验证和拒绝方案。"],
    ],
    workflow: {
      eyebrow: "Agent 工作流",
      heading: "让 agent 自然使用 Git，也自然继承决策历史。",
      steps: [
        ["mainline preflight --json", "确认当前分支、历史决策和协作风险。"],
        ["mainline start \"清理旧导出\"", "把用户目标变成一条明确 intent。"],
        ["mainline append \"保留兼容 route\"", "记录关键发现、转向和验证。"],
        ["mainline seal", "把这次为什么这么做写回 Git。"],
      ],
    },
    audiences: [
      ["给独立开发者", "今天这个 agent 放弃了某个方案，三周后的另一个 agent 也应该知道原因。"],
      ["给团队", "把 agent 的工作进展、历史约束和 review 逻辑变成所有人都能 fetch 到的 repo 事实。"],
    ],
    choices: {
      eyebrow: "我们的取舍",
      heading: "做项目记忆，不做效率监控。",
      cards: [
        ["记录 intent，不录 transcript", "Mainline 只留下以后还值得看的工程判断，不保存整段 AI 对话。"],
        ["改之前看，不是出事后复盘", "最值钱的时刻，是 agent 还没把废弃方案写回代码之前。"],
        ["记忆属于 repo，不属于某个 vendor", "今天用 Codex，明天换 Claude Code，项目记忆也不该丢。"],
        ["Git-native，不只靠 SaaS", "refs 和 notes 是底层记录，云端协作可以以后再加。"],
        ["Agent-agnostic", "Codex、Claude Code、Cursor、Copilot、Windsurf、内部 agent 都应该能用。"],
        ["帮 review，不做排行榜", "Mainline 让 reviewer 看懂这次改动的前因后果，不拿来给开发者排名。"],
      ],
    },
    cta: {
      eyebrow: "Public alpha",
      heading: "代码进 Git，agent 的关键判断也应该进 Git。",
      text: "Mainline 适合那些已经把 agent 用进真实工程流程、但开始担心上下文断掉的团队，期待您的反馈。",
      github: "查看 GitHub",
      designPartner: "成为设计伙伴",
    },
  },
  es: {
    metaTitle: "Mainline - Git para la era de la IA",
    metaDescription: "Mainline permite que los agentes guarden la intención y las decisiones del desarrollador junto con el código en Git, para que los equipos colaboren sobre criterio de ingeniería con el mismo flujo de Git.",
    ogTitle: "Mainline: Git para la era de la IA",
    ogDescription: "Guarda las decisiones de los agentes junto con el código en Git.",
    twitterTitle: "Mainline: Git para la era de la IA",
    twitterDescription: "Sin transcripciones largas ni otro servicio de memoria. El criterio de ingeniería duradero vuelve al repo.",
    eyebrow: "Registros de intención nativos en Git",
    heading: "Git para la era de la IA.",
    lede: "Mainline permite que los agentes guarden automáticamente la intención y las decisiones del desarrollador junto con el código en tu repo Git.",
    primaryCta: "Ver integración",
    secondaryCta: "Leer ensayo",
    install: "Instalar",
    installAria: "Comando de instalación",
    visualAria: "Vista previa de contexto de Mainline",
    terminalSnippet: `$ mainline preflight --json
# Lee primero el historial, las decisiones y los riesgos del repo

$ mainline start "Limpiar export antiguo"
$ mainline append "Mantener legacy CSV hasta completar la migración de clientes"
$ mainline seal
# Escribe este criterio de vuelta en Git`,
    intentCard: {
      label: "Datos guardados en tu repo Git",
      title: "Flujo nativo de Git",
      rows: [
        ["Guardado como", "Git refs y notes"],
        ["Colaboración", "fetch, branch, merge"],
        ["Lectura/escritura", "los agentes usan Git automáticamente"],
      ],
    },
    wedge: {
      eyebrow: "Posicionamiento central",
      heading: "No es otro sistema de memoria. Git lleva la memoria de los agentes.",
      paragraphs: [
        "El historial del código ya vive en Git. Mainline pone cada criterio de ingeniería importante del agente en la misma base de colaboración.",
        "Los equipos no necesitan guardar conversaciones completas ni inventar otro servicio compartido. Los agentes leen criterio histórico desde Git, terminan el trabajo y escriben el nuevo criterio de vuelta en Git.",
      ],
      cards: [
        ["El agente va a editar", "Primero lee por qué existe esa parte del código."],
        ["Git sincroniza criterio", "Compañeros, ramas y forks reciben el mismo historial de decisiones."],
        ["La review empieza por la intención", "El reviewer ya no tiene que inferir lo que el agente quería solo desde el diff."],
      ],
    },
    metrics: [
      ["Registrar", "La intención, los tradeoffs y las zonas prohibidas del agente se guardan con el código."],
      ["Sincronizar", "El equipo recibe el mismo historial de decisiones a través de Git."],
      ["Evitar", "Los futuros agentes ven trampas pasadas y límites de alto riesgo antes de editar."],
    ],
    preview: {
      decisionLedger: {
        heading: "Mainline no registra código ni conversaciones de IA. Registra la intención del desarrollador y las decisiones clave que los agentes destilan del trabajo.",
        intro: "Los chats son demasiado largos, las descripciones de PR llegan tarde y los comentarios de código son demasiado locales. Mainline comprime el criterio de ingeniería que futuros agentes necesitan en intent records dentro del repo.",
        rows: [
          ["Rutas abandonadas", "No repetir rutas ya descartadas", "Los enfoques probados y abandonados pueden no aparecer nunca en el código. Mainline los registra para que el siguiente agente vea la trampa antes de caer."],
          ["Conflictos vivos", "Detectar conflictos lógicos antes que Git conflicts", "Otro agente puede haber cambiado lógica de producto y producido un intent antes de abrir PR. Los demás agentes pueden verlo temprano y evitar el conflicto desde el principio."],
          ["Zonas de riesgo", "Leer restricciones del módulo antes de editar", "Parte del código puede parecer extraña y los comentarios no siempre alcanzan. Mainline le dice al agente qué restricciones explícitas tiene cada módulo."],
          ["Intent en review", "De mirar código a mirar intención", "El reviewer ve no solo el diff, sino el objetivo original, el razonamiento y las decisiones clave de quien implementó el cambio."],
        ],
      },
      gitNative: {
        heading: "Colabora sobre decisiones de agentes como colaboras sobre código.",
        intro: "Mainline reutiliza el modelo de colaboración maduro de Git. Sin una nueva base de datos de memoria, sin lock-in de plataforma y sin meter cada transcript de agente en el repo.",
        cards: [
          ["Fetch", "Recibe intents sellados del equipo y de otros agentes."],
          ["Branch", "Registra el objetivo, los giros y la validación de esta tarea en la rama actual."],
          ["Merge", "Vincula los commits mergeados con las decisiones que los produjeron."],
          ["Fork", "Contribuidores externos pueden traer sus intents a la review upstream."],
        ],
      },
      agentOperated: {
        heading: "Operado por los propios agentes.",
        text: "Mainline usa agent hooks, skills y CLI para leer y escribir intent. Los usuarios mantienen su workflow actual de AI coding: piden el cambio, revisan el diff y hacen review como siempre.",
        items: [
          ["Agent hooks", "Llevan los intents del repo al contexto al empezar una tarea y antes del handoff."],
          ["Skill", "Enseña a distintos agentes cuándo leer, cuándo escribir y cuándo parar para pedir juicio humano."],
          ["CLI", "Escribe intents en Git refs y notes, y colabora mediante fetch, branch y merge."],
        ],
      },
    },
    selfHub: {
      eyebrow: "Self-dogfood",
      heading: "Mainline publica su propio Hub de intent.",
      text: "Este es el Mainline Hub generado por el propio proyecto Mainline, con registros de intent reales del desarrollo diario. Cuando tu proyecto adopte Mainline, puede usar la misma vista para revisar decisiones históricas, riesgos y trabajo en curso.",
      cta: "Abrir el Hub live",
      aria: "Estadísticas del Hub live de Mainline",
      live: "Snapshot estático live",
      updated: "Actualizado",
      pendingLabel: "Esperando export de CI",
      pendingText: "La homepage sigue compilando sin datos del Hub. El dashboard aparece cuando el job programado escribe public/hub/data/intents.json.",
      insights: {
        heading: "Qué te ayuda a ver el Hub",
        decisions: {
          label: "Decisiones históricas",
          text: "{count} intents merged explican por qué el código llegó a su estado actual.",
        },
        constraints: {
          label: "Riesgos y restricciones",
          text: "{count} señales de riesgo y restricciones ayudan a los agentes a evitar trampas conocidas antes de editar.",
        },
        work: {
          label: "Trabajo en curso",
          text: "{count} intents proposed muestran qué están moviendo ahora el equipo y los agentes.",
        },
      },
      stats: {
        intents: "intents",
        proposed: "proposed",
        merged: "merged",
        constraints: "constraints",
        files: "files",
        actors: "actors",
      },
    },
    failure: {
      eyebrow: "El modo de fallo",
      heading: "Código razonable. Motivo histórico equivocado.",
      paragraphs: [
        "Un agente puede buscar en el repo, ver un TODO y terminar una cola Redis a medio hacer. Pero si el equipo ya abandonó Redis por eventos duplicados de billing, esa acción puede estar mal.",
        "La búsqueda de código dice qué existe ahora. Mainline registra el criterio que explica qué no debe repetirse.",
      ],
    },
    features: [
      ["Evitar errores repetidos", "Rutas descartadas, experimentos fallidos y zonas prohibidas aparecen antes de que el agente edite."],
      ["Detectar conflictos vivos", "El agente puede ver intents de otras ramas antes de que el conflicto llegue a Git."],
      ["Sincronizar al equipo", "Personas nuevas, reviewers y otros agentes leen el criterio actual del proyecto desde Git."],
      ["Entender la review", "Cada diff importante puede enlazarse con su objetivo, tradeoffs, validación y alternativas rechazadas."],
    ],
    workflow: {
      eyebrow: "Loop del agente",
      heading: "Lee historial. Hace el trabajo. Sella el criterio.",
      steps: [
        ["mainline preflight --json", "Confirma la rama actual, decisiones históricas y riesgos de colaboración."],
        ["mainline start \"Limpiar export antiguo\"", "Convierte el objetivo del usuario en un intent claro."],
        ["mainline append \"Mantener ruta compatible\"", "Registra hallazgos clave, giros y validación."],
        ["mainline seal", "Escribe por qué se hizo así de vuelta en Git."],
      ],
    },
    audiences: [
      ["Para builders independientes", "Si el agente de hoy abandona un plan, otro agente dentro de tres semanas debería saber por qué."],
      ["Para equipos", "Convierte el progreso de los agentes, las restricciones históricas y la lógica de review en hechos del repo que todos pueden fetch."],
    ],
    choices: {
      eyebrow: "Decisiones",
      heading: "Memoria del repo, no vigilancia de productividad.",
      cards: [
        ["Intent, no transcript", "Mainline registra criterio de ingeniería duradero, no cada token de una sesión de IA."],
        ["Antes de editar, no después", "El momento clave es antes de que el agente reviva un camino abandonado."],
        ["Del repo, no del proveedor", "La memoria viaja con el repo aunque cambie la herramienta de agente."],
        ["Nativo en Git", "Refs y notes son el registro base; una capa hosted puede venir después."],
        ["Agnóstico al agente", "Codex, Claude Code, Cursor, Copilot, Windsurf o agentes internos deben poder usarlo."],
        ["Contexto de review", "Mainline ayuda a revisar intención; no es un ranking de desarrolladores."],
      ],
    },
    cta: {
      eyebrow: "Public alpha",
      heading: "El código va a Git. El criterio del agente también debería.",
      text: "Mainline es para equipos que ya usan agentes en flujos de ingeniería reales y empiezan a preocuparse por la pérdida de contexto. Esperamos vuestro feedback.",
      github: "Ver en GitHub",
      designPartner: "Ser design partner",
    },
  },
} as const;

export const docsCopy = {
  en: {
    title: "Docs - Mainline",
    description: "Install Mainline, initialize a repository, and understand the agent protocol for Git-native intent memory.",
    eyebrow: "Docs",
    heading: "Install once. Let agents read and write repo memory.",
    intro: "Mainline has a human CLI and an agent protocol. Humans inspect memory; agents retrieve context before editing and record durable intent after meaningful work.",
    cards: [
      ["Install", "curl -fsSL https://raw.githubusercontent.com/mainline-org/mainline/main/install.sh | bash\nmainline doctor --setup", "The installer downloads the latest GitHub Release archive and verifies it against checksums."],
      ["Initialize a repo", "cd your-repo\nmainline init --actor-name \"alice\"", "Init writes `.mainline/config.toml`, configures Git refs, creates an actor identity, and installs agent guidance."],
      ["Human quick start", "mainline hub open\nmainline log\nmainline show <intent_id>\nmainline gaps", "Browse recent intent, inspect decisions, and find commits that still need coverage."],
      ["Agent protocol", "mainline context --current --json\nmainline start \"Add JWT auth\"\nmainline append \"Implemented JWT middleware\"\nmainline seal", "Agents read before writing, record meaning rather than keystrokes, and leave reviewable intent."],
    ],
    context: {
      eyebrow: "When context is required",
      heading: "Agents call Mainline before non-trivial edits.",
      paragraphs: [
        "Context is required for architecture changes, refactors, migrations, deletions, auth, billing, data model, permissions, release, CI, and cross-file behavior changes.",
        "Agents may skip Mainline only for narrow typo fixes, formatting-only edits, obvious one-line syntax fixes, or read-only inspection where the user explicitly asks to look at a single file.",
      ],
    },
  },
  zh: {
    title: "文档 - Mainline",
    description: "安装 Mainline，初始化项目，让 AI agent 改代码前先读项目记忆。",
    eyebrow: "文档",
    heading: "装一次，让 AI agent 每次动手前先看上下文。",
    intro: "人不用记复杂流程。你装好 Mainline 后，agent 负责在关键修改前读历史、在关键节点写记录；人主要用 CLI 和 Hub 看最近发生了什么。",
    cards: [
      ["安装", "curl -fsSL https://raw.githubusercontent.com/mainline-org/mainline/main/install.sh | bash\nmainline doctor --setup", "脚本会下载最新 release，并做 checksum 校验。"],
      ["初始化项目", "cd your-repo\nmainline init --actor-name \"alice\"", "初始化会写入配置、设置 Git refs、创建本机身份，并安装给 agent 看的使用说明。"],
      ["人怎么用", "mainline hub open\nmainline log\nmainline show <intent_id>\nmainline gaps", "打开 Hub 看最近的决策、风险、历史记录，以及哪些 commit 还缺解释。"],
      ["Agent 怎么用", "mainline context --current --json\nmainline start \"Add JWT auth\"\nmainline append \"Implemented JWT middleware\"\nmainline seal", "agent 先读再写，只记录有工程意义的进展，不记录每一次敲键盘。"],
    ],
    context: {
      eyebrow: "什么时候必须先看历史",
      heading: "只要不是小修小补，agent 都应该先问 Mainline。",
      paragraphs: [
        "比如架构调整、重构、迁移、删除代码、权限、账单、数据模型、CI、发布流程，或者任何跨文件行为变化。",
        "只有拼写修正、纯格式化、一眼能看懂的一行语法修复，才适合跳过。",
      ],
    },
  },
  es: {
    title: "Docs - Mainline",
    description: "Instala Mainline, inicializa un repositorio y entiende el protocolo de agente para memoria nativa en Git.",
    eyebrow: "Docs",
    heading: "Instala una vez. Deja que los agentes lean y escriban memoria del repo.",
    intro: "Mainline tiene una CLI humana y un protocolo para agentes. Los humanos inspeccionan memoria; los agentes recuperan contexto antes de editar y registran intent duradero después del trabajo relevante.",
    cards: [
      ["Instalar", "curl -fsSL https://raw.githubusercontent.com/mainline-org/mainline/main/install.sh | bash\nmainline doctor --setup", "El instalador descarga el último GitHub Release y lo verifica con checksums."],
      ["Inicializar repo", "cd your-repo\nmainline init --actor-name \"alice\"", "Init escribe `.mainline/config.toml`, configura refs de Git, crea una identidad de actor e instala guía para agentes."],
      ["Inicio rápido humano", "mainline hub open\nmainline log\nmainline show <intent_id>\nmainline gaps", "Explora intents recientes, revisa decisiones y encuentra commits que aún necesitan coverage."],
      ["Protocolo del agente", "mainline context --current --json\nmainline start \"Add JWT auth\"\nmainline append \"Implemented JWT middleware\"\nmainline seal", "Los agentes leen antes de escribir, registran significado y dejan intent revisable."],
    ],
    context: {
      eyebrow: "Cuando se requiere contexto",
      heading: "Los agentes llaman Mainline antes de ediciones no triviales.",
      paragraphs: [
        "El contexto es requerido para arquitectura, refactors, migraciones, eliminaciones, auth, billing, data model, permisos, release, CI y cambios de comportamiento entre archivos.",
        "Los agentes solo deberían saltarlo para typos, formato, arreglos obvios de una línea o inspección read-only de un archivo pedido explícitamente.",
      ],
    },
  },
} as const;

export const specCopy = {
  en: {
    title: "Mainline Intent Record Spec | Git-native agent memory",
    description: "The Mainline Intent Record Spec covers Git-native actor logs, pin notes, lifecycle, fingerprints, checks, and agent memory.",
    eyebrow: "Intent Record Spec",
    heading: "Repo memory belongs to the repo.",
    intro: "Mainline stores engineering intent in Git refs and notes so memory is portable, inspectable, local-first, and readable across agent vendors.",
    storage: [
      ["Actor logs", "refs/heads/_mainline/actor/<id>", "Each developer or agent writes an append-only event log. Only the actor writes to its own log."],
      ["Pin notes", "refs/notes/mainline/intents", "When code lands on main, notes link merged commits back to the intent that produced them."],
    ],
    lifecycle: {
      eyebrow: "Lifecycle",
      heading: "Drafting to durable memory",
      aria: "Intent lifecycle",
      states: ["drafting", "sealed local", "proposed", "merged", "reverted"],
      text: "Terminal states such as abandoned, superseded, and reverted remain valuable: they prevent future agents from reviving a path the team already rejected.",
    },
    cards: [
      ["Semantic fingerprints", "Seal time extracts files, subsystems, API changes, behavioral changes, and tags for low-latency overlap checks."],
      ["Phase checks", "Phase 1 screens overlaps with weighted Jaccard similarity. Phase 2 lets an agent judge semantic conflicts when needed."],
      ["Hub", "The human reading surface shows pending work, file constraints, decisions, risks, and coverage gaps."],
      ["Config", "Repos configure main branch, actor-log prefix, skip patterns, sync freshness, check thresholds, and merge strategy."],
    ],
  },
  zh: {
    title: "规范 - Mainline",
    description: "Mainline 如何把项目记忆放进 Git：每个人写自己的日志，合并后用 notes 关联到 commit。",
    eyebrow: "规范",
    heading: "项目记忆应该跟着项目走，而不是锁在某个 AI 工具里。",
    intro: "Mainline 把关键工程记忆存在 Git refs 和 notes 里。换 agent、换机器、换工具，都还能读到这份历史。",
    storage: [
      ["Actor logs", "refs/heads/_mainline/actor/<id>", "每个开发者或 agent 都写自己的追加日志，互不抢写。"],
      ["Pin notes", "refs/notes/mainline/intents", "代码合进 main 后，用 Git notes 把 commit 和当时的 intent 关联起来。"],
    ],
    lifecycle: {
      eyebrow: "Lifecycle",
      heading: "一次想法，最后变成可继承的项目记忆",
      aria: "Intent lifecycle",
      states: ["drafting", "sealed local", "proposed", "merged", "reverted"],
      text: "被放弃、被取代、被回滚的记录也很重要。它们告诉未来的 agent：这条路以前走过，别再重来。",
    },
    cards: [
      ["指纹", "seal 时记录涉及哪些文件、模块、行为变化和标签，用来快速发现重叠工作。"],
      ["冲突检查", "先用轻量规则筛一遍；真有语义冲突时，再让 agent 做更细判断。"],
      ["Hub", "给人看的界面：最近的 intent、文件约束、风险、决策和缺口。"],
      ["配置", "每个 repo 可以配置主分支、日志前缀、跳过规则、同步频率和检查阈值。"],
    ],
  },
  es: {
    title: "Spec - Mainline",
    description: "La spec de Mainline: actor logs, pin notes, lifecycle, fingerprints, checks y memoria de intent nativos en Git.",
    eyebrow: "Spec",
    heading: "La memoria del repo pertenece al repo.",
    intro: "Mainline guarda engineering intent en refs y notes de Git para que la memoria sea portable, inspeccionable, local-first y legible entre proveedores de agentes.",
    storage: [
      ["Actor logs", "refs/heads/_mainline/actor/<id>", "Cada developer o agente escribe un event log append-only. Solo el actor escribe en su propio log."],
      ["Pin notes", "refs/notes/mainline/intents", "Cuando el código llega a main, las notes enlazan commits merged con el intent que los produjo."],
    ],
    lifecycle: {
      eyebrow: "Lifecycle",
      heading: "De drafting a memoria duradera",
      aria: "Ciclo de vida de intent",
      states: ["drafting", "sealed local", "proposed", "merged", "reverted"],
      text: "Estados terminales como abandoned, superseded y reverted siguen siendo valiosos: evitan que futuros agentes revivan caminos ya rechazados.",
    },
    cards: [
      ["Semantic fingerprints", "Al sellar, Mainline extrae files, subsystems, API changes, behavioral changes y tags para checks de solapamiento de baja latencia."],
      ["Phase checks", "Phase 1 detecta solapamientos con weighted Jaccard. Phase 2 deja que un agente juzgue conflictos semánticos cuando hace falta."],
      ["Hub", "La superficie humana muestra pending work, restricciones por archivo, decisiones, riesgos y coverage gaps."],
      ["Config", "Los repos configuran main branch, actor-log prefix, skip patterns, sync freshness, check thresholds y merge strategy."],
    ],
  },
} as const;

export const blogCopy = {
  en: {
    title: "Blog - Mainline",
    description: "Essays on repo memory, AI coding agents, engineering intent, and Git-native collaboration.",
    eyebrow: "Mainline Blog",
    heading: "Writing about repo memory for coding agents.",
    intro: "Essays on why agents need historical engineering context before they edit production code.",
    category: "Essay",
    postTitle: "Why Coding Agents Need Repo Memory",
    postDescription: "Code tells agents what exists. It does not tell them why.",
  },
  zh: {
    title: "博客 - Mainline",
    description: "用大白话聊 AI coding agents、项目记忆、工程决策和 Git 原生协作。",
    eyebrow: "Mainline 博客",
    heading: "聊聊 AI 写代码时最容易断掉的上下文。",
    intro: "这里写 Mainline 背后的判断：为什么代码库不只需要代码，还需要记住当时为什么这么做。",
    category: "文章",
    postTitle: "为什么 AI 写代码前，得先知道项目以前踩过哪些坑",
    postDescription: "代码告诉 AI 现在有什么，但很少告诉它当时为什么这么做。",
  },
  es: {
    title: "Blog - Mainline",
    description: "Ensayos sobre memoria del repo, AI coding agents, engineering intent y colaboración nativa en Git.",
    eyebrow: "Mainline Blog",
    heading: "Escritura sobre memoria del repo para coding agents.",
    intro: "Por qué los agentes necesitan contexto histórico de ingeniería antes de editar código de producción.",
    category: "Ensayo",
    postTitle: "Por qué los coding agents necesitan memoria del repo",
    postDescription: "El código dice qué existe. No dice por qué.",
  },
} as const;

export const comparisonsCopy = {
  rag: {
    en: {
      title: "Mainline vs RAG for coding agents | Mainline",
      description: "RAG retrieves similar code. Mainline retrieves historical engineering intent before coding agents edit.",
      eyebrow: "Comparison",
      heading: "Mainline vs RAG",
      intro: "Code retrieval is useful. It is not the same thing as repo memory.",
      headers: ["", "RAG", "Mainline"],
      rows: [
        ["Best at", "Finding relevant code and documents", "Recording decisions, risks, anti-patterns, and lifecycle"],
        ["Timing", "Usually used during code inspection", "Required before non-trivial edits"],
        ["Failure mode", "Retrieves the abandoned Redis implementation", "Explains why Redis was abandoned"],
        ["System of record", "Vector store or vendor index", "Git refs and notes owned by the repo"],
      ],
    },
    zh: {
      title: "Mainline vs RAG",
      description: "RAG 帮 AI 找相关代码；Mainline 告诉 AI 这段代码背后的历史原因。",
      eyebrow: "对比",
      heading: "Mainline vs RAG",
      intro: "代码检索很有用，但它回答不了“这条路以前为什么走不通”。",
      headers: ["", "RAG", "Mainline"],
      rows: [
        ["擅长", "找到相关代码和文档", "记录当时为什么这么定、哪些风险要注意"],
        ["发生时机", "通常在看代码时使用", "在真正动手改之前就应该读"],
        ["典型坑", "找到了那个半成品 Redis 实现", "告诉你 Redis 当时为什么被放弃"],
        ["记录放哪", "向量库或某个工具的索引里", "repo 自己的 Git refs 和 notes 里"],
      ],
    },
    es: {
      title: "Mainline vs RAG",
      description: "RAG ayuda a encontrar código similar. Mainline ayuda a entender intent histórico antes de editar.",
      eyebrow: "Comparación",
      heading: "Mainline vs RAG",
      intro: "La recuperación de código es útil. No es lo mismo que memoria del repo.",
      headers: ["", "RAG", "Mainline"],
      rows: [
        ["Mejor para", "Encontrar código y documentos relevantes", "Registrar decisiones, riesgos, anti-patterns y lifecycle"],
        ["Momento", "Normalmente durante la inspección de código", "Antes de ediciones no triviales"],
        ["Fallo típico", "Recupera la implementación Redis abandonada", "Explica por qué Redis fue abandonado"],
        ["Sistema de registro", "Vector store o índice del proveedor", "Refs y notes de Git propiedad del repo"],
      ],
    },
  },
  session: {
    en: {
      title: "Mainline vs session memory tools | Mainline",
      description: "Session memory captures conversations. Mainline preserves durable engineering intent for future agents and reviewers.",
      eyebrow: "Comparison",
      heading: "Mainline vs session memory",
      intro: "Transcripts are evidence. Future agents need the compact decision record.",
      firstHeading: "Session memory records what happened in one conversation.",
      paragraphs: [
        "It can preserve prompts, responses, tool calls, file snapshots, and diffs. That is useful for replay, audit, rollback, and provenance.",
        "But future agents usually need the durable conclusion: Redis was abandoned, CSV was deprecated, OAuth middleware must stay until mobile v3 sunsets, and this migration risk was accepted with a follow-up.",
      ],
      cards: [
        ["Session memory", "High-fidelity transcript of a run. Useful as evidence after the fact."],
        ["Mainline", "Structured intent memory attached to the repo. Useful before the next edit."],
      ],
    },
    zh: {
      title: "Mainline vs Session Memory",
      description: "Session memory 记录一整段对话；Mainline 记录未来真正需要继承的工程结论。",
      eyebrow: "对比",
      heading: "Mainline vs session memory",
      intro: "完整聊天记录是证据，但未来 agent 最需要的是一句清楚的结论。",
      firstHeading: "Session memory 适合事后回放，不适合每次改代码前通读。",
      paragraphs: [
        "它可以保存 prompt、回复、工具调用、文件快照和 diff。这对审计、回滚、复盘很有用。",
        "但下一个 agent 通常只需要知道结论：Redis 已经试废了，CSV 不再加新字段，OAuth middleware 暂时不能删，这个迁移风险已经接受并留了后续事项。",
      ],
      cards: [
        ["Session memory", "记录一次运行的完整过程。适合事后查证。"],
        ["Mainline", "把关键工程结论挂在 repo 上。适合下一次编辑前读取。"],
      ],
    },
    es: {
      title: "Mainline vs Session Memory",
      description: "Session memory captura conversaciones. Mainline preserva engineering intent duradero para futuros agentes y reviewers.",
      eyebrow: "Comparación",
      heading: "Mainline vs session memory",
      intro: "Los transcripts son evidencia. Futuros agentes necesitan el registro compacto de decisiones.",
      firstHeading: "Session memory registra lo que pasó en una conversación.",
      paragraphs: [
        "Puede preservar prompts, respuestas, tool calls, snapshots y diffs. Sirve para replay, audit, rollback y provenance.",
        "Pero los futuros agentes suelen necesitar la conclusión duradera: Redis fue abandonado, CSV fue deprecated, OAuth middleware debe quedarse hasta mobile v3 sunset y este riesgo de migración fue aceptado con follow-up.",
      ],
      cards: [
        ["Session memory", "Transcript de alta fidelidad de una ejecución. Útil como evidencia después."],
        ["Mainline", "Intent memory estructurada y adjunta al repo. Útil antes de la siguiente edición."],
      ],
    },
  },
  pr: {
    en: {
      title: "Mainline vs PR descriptions | Mainline",
      description: "PR descriptions explain a diff after it exists. Mainline gives agents and reviewers the engineering intent before the next change.",
      eyebrow: "Comparison",
      heading: "Mainline vs PR descriptions",
      intro: "A PR description is useful review context. It is not durable repo memory for future agents.",
      firstHeading: "PR descriptions start after the code has already changed.",
      paragraphs: [
        "They summarize a branch for the current reviewer, often under deadline pressure. They can be skipped, rewritten, squashed away, or detached from the next agent's working context.",
        "Mainline records the durable part: the decision, rejected alternatives, risks, anti-patterns, lifecycle, and commit pins that should matter before someone touches the same area again.",
      ],
      cards: [
        ["Before the diff", "Agents can read prior intent before reviving an abandoned approach or deleting a legacy constraint."],
        ["During review", "Reviewers compare the implementation against stated intent instead of inferring intent from the changed files."],
        ["After merge", "The record stays attached to the repo, so future humans and agents can retrieve it by file, query, or current work."],
        ["Not a replacement", "PR descriptions still matter. Mainline makes their durable conclusions queryable after the PR tab is gone."],
      ],
    },
    zh: {
      title: "Mainline vs PR 描述",
      description: "PR 描述解释已经改完的 diff；Mainline 把未来还需要继承的工程意图留在 repo 里。",
      eyebrow: "对比",
      heading: "Mainline vs PR 描述",
      intro: "PR 描述很有用，但它更像当次 review 的说明，不是未来 agent 动手前一定能读到的项目记忆。",
      firstHeading: "PR 描述通常发生在代码已经改完之后。",
      paragraphs: [
        "它是写给当前 reviewer 看的，经常赶时间、会被改写、会被 squash，三个月后的 agent 不一定能检索到。",
        "Mainline 记录的是更耐用的部分：当时为什么这么做、哪些方案放弃了、哪些风险接受了、哪些坑以后别再踩，以及最后落在哪些 commit 上。",
      ],
      cards: [
        ["改之前", "agent 先读历史 intent，别一上来就复活旧方案或删掉保命逻辑。"],
        ["review 时", "reviewer 不用从 diff 里猜作者想法，可以直接核对实现有没有对上 intent。"],
        ["合并后", "记录跟着 repo 走，未来可以按文件、关键词或当前任务重新找回来。"],
        ["不替代 PR", "PR 描述仍然要写。Mainline 只是把值得长期保留的结论变成可检索的 repo memory。"],
      ],
    },
    es: {
      title: "Mainline vs PR Descriptions",
      description: "Los PR descriptions explican un diff después de existir. Mainline da intent de ingeniería antes del siguiente cambio.",
      eyebrow: "Comparación",
      heading: "Mainline vs PR descriptions",
      intro: "Un PR description ayuda en review. No es memoria duradera del repo para futuros agentes.",
      firstHeading: "Los PR descriptions empiezan cuando el código ya cambió.",
      paragraphs: [
        "Resumen una branch para el reviewer actual. Pueden saltarse, reescribirse, perderse con squash, o quedar fuera del contexto del siguiente agente.",
        "Mainline guarda la parte duradera: decisión, alternativas rechazadas, riesgos, anti-patterns, lifecycle y commits que deberían importar antes de tocar esa zona otra vez.",
      ],
      cards: [
        ["Antes del diff", "Los agentes leen intent previo antes de revivir un enfoque abandonado o borrar una restricción legacy."],
        ["Durante review", "Reviewers comparan la implementación contra el intent declarado, no contra una intención inferida desde los archivos modificados."],
        ["Después del merge", "El record queda adjunto al repo para que humanos y agentes lo recuperen por archivo, query o trabajo actual."],
        ["No reemplaza el PR", "Los PR descriptions siguen importando. Mainline hace que sus conclusiones duraderas sean queryables después."],
      ],
    },
  },
} as const;
