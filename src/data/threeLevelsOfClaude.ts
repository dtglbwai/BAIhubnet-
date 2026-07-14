export const threeLevelsOfClaude = [
  {
    level: 'Beginner',
    color: 'bg-rose-50',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-900',
    iconColor: 'text-rose-600',
    items: [
      { title: 'Set Your Tone', desc: 'Pick Normal, Concise, or Formal based on your preference' },
      { title: 'Turn On Memory', desc: 'Go to Settings -> Capabilities and switch Memory on so Claude remembers context' },
      { title: 'Reference Chats', desc: 'Allow Claude to search and reference other chats.' },
      { title: 'Pick The Right Model', desc: 'Switch between Haiku (fast), Sonnet (everyday tasks), and Opus (deep reasoning).' },
      { title: 'Turn On Web Research', desc: 'Click on the "+" icon and toggle Web research to let it scrape information for every search.' },
      { title: 'Switch On Code Execution', desc: 'Useful for calculations, analysis, and building simple tools without writing code.' },
    ]
  },
  {
    level: 'Intermediate',
    color: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-900',
    iconColor: 'text-green-600',
    items: [
      { title: 'Create A Project', desc: 'One project per recurring task. Claude keeps your context, files, and instructions in one place.' },
      { title: 'Write Project Instructions', desc: 'Open a Project, go to Instructions, and write all the context it needs.' },
      { title: 'Use Connectors', desc: 'Link Gmail, Slack, Notion, etc. so Claude can pull information them.' },
      { title: 'Build Your Own Skill', desc: 'Write down a task you repeat every week. Save it as a Skill and reuse it without re-explaining.' },
      { title: 'Enable Extended Thinking', desc: 'Switch to Opus and turn on Extended Thinking so Claude can actually reason before responding.' },
      { title: 'Update Your Memory', desc: 'Go to Settings -> Memory to view, edit, or delete what Claude remembers.' },
    ]
  },
  {
    level: 'Advanced',
    color: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-900',
    iconColor: 'text-orange-600',
    items: [
      { title: 'Access To Folders', desc: 'In Cowork, select which folders on your computer. Prompt Cowork to work directly in those files.' },
      { title: 'Recurring Tasks', desc: 'In Cowork, create a scheduled task and set how often it should run.' },
      { title: 'Build A Plugin', desc: 'Package the relevant skills, connectors and instructions into a Plugin (i.e financial analysis).' },
      { title: 'Dispatch Tasks From Phone', desc: 'Open Dispatch in Cowork on your phone, assign Claude a task, it runs while you\'re away from PC.' },
      { title: 'Create A Claude.md File', desc: 'Ask Claude Code to interview you about a project and turn your answers into a CLAUDE.md file.' },
      { title: 'Install Claude In Chrome', desc: 'Add the extension and Claude will learn any tasks in your browser.' },
    ]
  }
];
