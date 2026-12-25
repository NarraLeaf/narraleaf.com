import type { Locale } from '@/lib/i18n';

/**
 * Copy taken verbatim from the original Project overview document
 * (now /docs/narraleaf-project) so the hub and the doc never drift apart.
 */
export const projectIntroCopy = {
  zh: {
    introTitle: '项目介绍',
    intro: [
      'NarraLeaf Project 是一个面向视觉小说体验构建的生态系统，覆盖从创作到交付的主要路径，它将零代码 Studio、自托管 Team 协作服务器和轻量 React 播放器放在同一套项目理念下，让团队可以选择合适的起点，同时保留进入完整 NarraLeaf Project 生态的空间',
      '这个项目围绕轻量 Web 技术、结构化内容和可增长的工作流设计，个人创作者可以先专注于场景与叙事流程，开发者也可以继续使用 TypeScript、版本控制、打包流程和应用级定制能力',
    ],
    philosophyTitleTail: '与理念',
    tagline: 'NarraLeaf Project 是面向视觉小说制作、团队协作与 React 嵌入的一组工具与运行时',
    philosophyLead: 'NarraLeaf Project 不只是产品列表，也是一种让视觉小说项目在规模增长后仍然保持清晰的项目结构',
    philosophyLabel: '这个生态强调：',
    principles: [
      '将创作工具、运行时行为、渲染层和播放器集成分离清楚',
      '建立在 Web 与 TypeScript 基础上，便于接入已有开发工作流',
      '让项目文件和工具链可以像现代软件一样被审查、版本管理、测试和交付',
      '提供多种入口，但让它们服务于同一个项目方向，而不是变成互不相关的产品',
    ],
    philosophyOutro:
      '因此，一个项目可以从可视化工作流开始，在需要时深入到桌面交付细节，也可以只把播放器层嵌入已有的 React 产品中',
    readDoc: '阅读完整 Project 文档',
  },
  en: {
    introTitle: 'About the project',
    intro: [
      'NarraLeaf Project is an ecosystem for building visual novel experiences with a clear path from authoring to delivery. It brings together a zero-code Studio editor, a self-hosted Team collaboration server and a lightweight React player so teams can choose the right starting point without leaving the broader NarraLeaf Project model.',
      'The project is designed around lightweight web technologies, structured content, and workflows that can grow from an individual prototype into a maintained software project. Authors can focus on scenes and narrative flow, while developers can keep access to TypeScript, version control, packaging, and application-level customization.',
    ],
    philosophyTitleTail: '& philosophy',
    tagline: 'NarraLeaf Project is a set of tools and runtimes for visual novel authoring, team collaboration and React embedding',
    philosophyLead: 'NarraLeaf Project is not only a product list. It is a project structure for keeping visual novel work understandable as it grows.',
    philosophyLabel: 'The ecosystem favors:',
    principles: [
      'A clear separation between authoring tools, runtime behavior, rendering, and player integration.',
      'Web and TypeScript foundations that fit existing development workflows.',
      'Project files and tooling that can be reviewed, versioned, tested, and shipped like modern software.',
      'Multiple entry points that share the same direction instead of becoming unrelated products.',
    ],
    philosophyOutro:
      'This lets a project begin with a visual workflow, move deeper into desktop delivery concerns when needed, or embed only the player layer inside an existing React product.',
    readDoc: 'Read the full Project docs',
  },
  ja: {
    introTitle: 'プロジェクト紹介',
    intro: [
      'NarraLeaf Project は、創作から配布までの明確な道筋を持つ、ビジュアルノベル体験を構築するためのエコシステムであり、ゼロコードの Studio、セルフホスト型の Team コラボレーションサーバー、軽量な React プレイヤーを 1 つにまとめており、チームはより広い NarraLeaf Project のモデルから外れることなく、適切な出発点を選べます',
      'このプロジェクトは、軽量な Web 技術、構造化されたコンテンツ、そして個人のプロトタイプから継続的に保守されるソフトウェアプロジェクトへと成長できるワークフローを中心に設計されており、制作者はシーンと物語の流れに集中でき、開発者は TypeScript、バージョン管理、パッケージング、アプリケーションレベルのカスタマイズへのアクセスを保ち続けられます',
    ],
    philosophyTitleTail: 'と理念',
    tagline: 'NarraLeaf Project は、ビジュアルノベル制作、チーム共同編集、React 組み込みのためのツールとランタイム群です',
    philosophyLead: 'NarraLeaf Project は単なる製品の一覧ではなく、ビジュアルノベルの制作が規模を増しても理解しやすいままであるための、プロジェクトの構造です',
    philosophyLabel: 'このエコシステムが重視しているのは次の点です',
    principles: [
      '創作ツール、ランタイムの挙動、レンダリング、プレイヤー統合を明確に分離すること',
      '既存の開発ワークフローに馴染む、Web と TypeScript の基盤であること',
      'プロジェクトのファイルとツール群が、現代的なソフトウェアと同じようにレビューされ、バージョン管理され、テストされ、出荷できること',
      '複数の入口を用意しつつ、それらが無関係な製品になるのではなく、同じ方向性を共有すること',
    ],
    philosophyOutro:
      'これにより、プロジェクトはビジュアルなワークフローから始め、必要になればデスクトップでの配布に関する事柄に踏み込み、あるいはプレイヤー層だけを既存の React 製品に組み込む、といった進め方が可能になります',
    readDoc: 'Project ドキュメントを読む',
  },
} satisfies Record<Locale, object>;

export const pathProductCopy = {
  studio: {
    zh: [
      'NarraLeaf Studio 是零代码创作与编辑路径，它面向希望通过引导式可视化环境构建故事结构、场景和制作流程的创作者与团队',
      '当项目的首要任务是创作和维护内容，而不是立即处理应用内部实现时，Studio 是最合适的起点',
    ],
    en: [
      'NarraLeaf Studio is the zero-code authoring and editing path. It is intended for creators and teams who want to build story structure, scenes, and production workflow through a guided visual environment.',
      'Studio is the best starting point when the primary task is creating and maintaining content before dealing with application internals.',
    ],
    ja: [
      'NarraLeaf Studio は、ゼロコードでの創作と編集の道筋であり、ガイド付きのビジュアル環境を通じて、ストーリー構造、シーン、制作ワークフローを組み立てたい制作者やチームを対象としています',
      'アプリケーションの内部を扱うより先に、コンテンツの創作と保守が最優先の課題である場合、Studio が最も適した出発点です',
    ],
  },
  team: {
    zh: [
      'NarraLeaf Team 是多人共同维护项目时使用的协作服务器，它保存当前文档、版本、角色、批注、审阅、待办与制作记录，并提供自己的 Web 控制台',
      '项目需要共享权威来源、按角色控制访问或保留完整制作记录时，加入 Team，Studio 仍是创作客户端',
    ],
    en: [
      'NarraLeaf Team is the collaboration server for projects made by more than one person. It holds the current documents, versions, roles, comments, reviews, to-dos and production record, and serves its own web console.',
      'Add Team when the project needs a shared source of truth, role-based access or a record of who changed what. Studio remains the authoring client.',
    ],
    ja: [
      'NarraLeaf Team は、複数人でプロジェクトを進めるためのコラボレーションサーバーであり、現在のドキュメント、バージョン、役割、コメント、レビュー、ToDo、制作の記録を保持し、独自の Web コンソールも提供します',
      '共有の正本、役割ごとのアクセス、誰が何を変えたかの記録が必要なときに Team を加え、制作クライアントは引き続き Studio です',
    ],
  },
  react: {
    zh: [
      'NarraLeaf-React 是轻量 React 播放器路径，它适合希望将视觉小说体验嵌入 Web 产品，或需要深度定制播放器 UI 的团队',
      '这条路径让播放器保持贴近 React 生态，适用于故事体验只是更大应用中的一部分的场景',
    ],
    en: [
      'NarraLeaf-React is the lightweight React player path. It is intended for teams that want to embed visual novel experiences in a web product or customize the player UI deeply.',
      'This path keeps the player close to the React ecosystem, making it useful when the story experience is one part of a larger application.',
    ],
    ja: [
      'NarraLeaf-React は軽量な React プレイヤーの道筋であり、ビジュアルノベル体験を Web 製品に組み込みたい、あるいはプレイヤーの UI を深くカスタマイズしたいチームを対象としています',
      'この道筋では、プレイヤーを React エコシステムに近い形で保てるため、ストーリー体験がより大きなアプリケーションの一部である場合に有用です',
    ],
  },
} as const;
