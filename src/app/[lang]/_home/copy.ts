import type { Locale } from '@/lib/i18n';

export function homepage(lang: Locale) {
  const t = (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
  return {
    download: t('免费下载 Studio', 'Get Studio free', 'Studio を無料ダウンロード'),
    finalDownload: t(
      '免费下载 NarraLeaf Studio 2.0',
      'Get NarraLeaf Studio 2.0 free',
      'NarraLeaf Studio 2.0 を無料ダウンロード',
    ),
    navDownload: t('下载 Studio', 'Download Studio', 'ダウンロード'),
    guide: t('观看文档与教程', 'Docs & tutorials', 'ドキュメントとチュートリアル'),
    headline: t('做视觉小说', 'Make visual novels', 'ノベルゲームを作る'),
    prefix: t('不只是', 'Go beyond ', 'その先の'),
    accent: t('视觉小说', 'visual novels', '体験まで'),
    lead: t(
      'NarraLeaf Studio 是免费开源的视觉小说制作工具，商业发行零抽成。\n不用写代码就能编排分支剧情、设计界面，用 600 多个蓝图节点搭建玩法。',
      'NarraLeaf Studio is a free, open-source visual novel maker with no royalties.\nWrite branching stories, design screens and build gameplay with 600+ nodes, all without code.',
      'NarraLeaf Studio は無料で使えるオープンソースのノベルゲーム制作ツールです。\nコードを書かずに物語を分岐させ、画面をデザインし、600 種類以上のノードで遊びを組み立てられます。',
    ),
    intro: t('初次见面，新的引擎', 'Meet your new engine', 'はじめまして、新しいエンジンです'),
    introText: t(
      '从第一部视觉小说，到一部三十万字的成品；从一人社团，到成熟企业\nNarraLeaf Studio 永远能在创作前线',
      'From your first scene to a full-length release, solo or with a team,\nNarraLeaf Studio stays with you all the way',
      '初めての作品から長編まで、個人制作からチーム開発まで\nNarraLeaf Studio は創作の現場に寄り添います',
    ),
    features: [
      [
        t('不用程序员，也能写剧本', 'Write without code', 'プログラムなしで脚本を書く'),
        t(
          '在故事编辑器里，像写小说一样输入对白　选中一行，就能给角色换表情、调整站位或让音乐淡出\n已有剧本？直接导入 Word、Excel、CSV 或 Fountain 文件',
          'Type dialogue like prose — Pick a line to change an expression, move a character or fade out the music — Import existing scripts from Word, Excel, CSV or Fountain',
          '小説を書くように台詞を入力　行を選んで表情や立ち位置、BGM を調整できます　Word、Excel、CSV、Fountain の脚本も取り込めます',
        ),
      ],
      [
        t('捏出界面，所见即所得', 'Design on the canvas', '見たままに画面をデザイン'),
        t(
          '像排版手账一样摆放立绘、对话框和按钮　从标题页到存读档菜单，每一处都能在画布上直接调整\n也可以导入 PSD 或 Figma 设计稿，继续编辑其中的控件',
          'Arrange sprites, dialogue boxes and buttons on the canvas — Customize everything from the title to the save menu, or import editable layers from PSD and Figma',
          '立ち絵や会話枠、ボタンをキャンバスに配置　タイトルからセーブ画面まで編集でき、PSD や Figma からも取り込めます',
        ),
      ],
      [
        t('角色管理，直观又方便', 'Every expression in one place', 'キャラクターを一括管理'),
        t(
          '把服装、表情和头像放在同一张角色卡里　点选缩略图，立即对照立绘与对白头像\n支持分层立绘、Live2D、Spine 与 PNG 序列帧',
          'Keep outfits, expressions and portraits together — Click a thumbnail to compare the full sprite with its dialogue portrait — Use layered art, Live2D, Spine or PNG sequences',
          '衣装、表情、顔アイコンをまとめて管理　サムネイルで立ち絵と顔を見比べられます　レイヤー、Live2D、Spine、PNG 連番に対応',
        ),
      ],
      [
        t('解放双手，自动管理配音', 'Keep voice tracks in sync', 'ボイスをまとめて管理'),
        t(
          '配音表按场景汇总台词，逐句显示角色、音频和时长　按角色筛选、试听，快速找出缺漏\n录音更新时，在表里替换即可，无需再把播放指令写进剧本',
          'Review each line, speaker, recording and duration by scene — Filter by character, listen for gaps and replace a take without adding playback commands to the script',
          'シーンごとに台詞、話者、音声、長さを一覧表示　キャラクターで絞り込み、試聴や差し替えができます　再生命令を書く必要はありません',
        ),
      ],
      [
        t('开发模式，调试轻而易举', 'Debug as you play', '遊びながらデバッグ'),
        t(
          '在运行中的游戏旁打开故事时间线，看清每一句对白前后执行了哪些动作\n随时切换变量、界面和日志面板，找到分支走错的那一步',
          'Follow the story timeline beside the running game — Inspect variables, screens and logs to find the exact step where a branch took the wrong turn',
          'ゲームの横でタイムラインを追い、台詞の前後の動作を確認　変数、画面、ログを切り替えて分岐の原因を探せます',
        ),
      ],
    ],
    beyond: t('不只是视觉小说', 'Beyond visual novels', 'ノベルゲームの、その先へ'),
    beyondText: t(
      '我们相信，每个玩家看到的界面都不应被固定模板锁死\nStudio 内置 600 多个蓝图节点，连好节点，把变量绑定到界面\n从一条未读消息到一场限时挑战，交互本身就能成为玩法',
      'Your interface can be part of the game\nConnect over 600 blueprint nodes and bind variables to controls in Studio\nTry a conversation, a daily routine, a relationship or a timed challenge',
      '決まったテンプレートに縛られない画面を\n600 種類以上のノードをつなぎ、変数を画面にバインド\n未読メッセージから時間制限のある挑戦まで、操作そのものが遊びになります',
    ),
    scenarios: [
      [
        t('手机聊天界面', 'Phone chat', 'チャット画面'),
        t(
          '用气泡、未读消息和弹窗通知，让对话像真的发生在手机上',
          'Turn messages into a conversation with bubbles and unread alerts',
          '吹き出しや未読通知でスマホの会話を再現',
        ),
      ],
      [
        t('行动与数值模拟玩法', 'Daily choices', '行動シミュレーション'),
        t(
          '选择今天的行动，消耗体力，走进不同的故事分支',
          'Choose how to spend your energy and open a new branch',
          '体力を使って今日の行動を選び、物語を分岐',
        ),
      ],
      [
        t('好感度面板与数值养成', 'Relationships', '好感度と育成'),
        t(
          '把好感度绑定到进度条，让新的剧情随关系变化解锁',
          'Bind affinity to a meter and unlock scenes as you grow closer',
          '好感度をゲージに反映し、新しいシーンを解放',
        ),
      ],
      [
        t('自定义键鼠 / 手柄游戏', 'Custom controls', 'キー・マウス・パッド操作'),
        t(
          '用输入事件和计时器制作 QTE 判定、解谜机关与轻量小游戏',
          'Combine inputs and timers for quick-time events and puzzles',
          '入力イベントとタイマーで QTE やパズルを作成',
        ),
      ],
    ],
    agent: t(
      '创意 100% 归你\n繁琐杂活，交给 Agent 完成',
      '100% your vision\nLeave the busywork to an agent',
      '創造はすべてあなたの手に\n手間のかかる作業は Agent に',
    ),
    agentText: t(
      '想给界面加动效，却不熟悉蓝图？读不懂报错，不知道从哪一行改起？\n用 NarraLeaf Studio MCP 与 Skill 接入熟悉的 Agent\n让它帮你检查工程、整理资源、连接节点，画稿和故事由你做主',
      'Need help wiring a blueprint or tracing an error?\nConnect your preferred agent with Studio MCP and Skills\nDelegate project checks and asset organization while you direct the art and story',
      '画面に動きをつけたい、エラーの原因を探したい\nStudio MCP と Skill で使い慣れた Agent を接続\n素材整理やノード接続を任せ、絵と物語に集中できます',
    ),
    sidekickDemo: t(
      '模拟演示：侧栏助手修改启动页标题并添加副标题',
      'Simulated demo of Sidekick changing the opening title and adding a subtitle',
      'サイドキックで起動画面のタイトルを変更し、サブタイトルを追加するシミュレーション',
    ),
    tools: [
      [
        'MCP + ' + t('官方 Skill', 'official Skills', '公式 Skill'),
        t(
          '连接 Codex、Claude Code 等外部 Agent，直接读懂工程结构',
          'Give Codex or Claude Code access to the project structure',
          'Codex や Claude Code からプロジェクトを参照',
        ),
      ],
      [
        t('内置侧边助手（BYOK）', 'Built-in assistant (BYOK)', '内蔵アシスタント（BYOK）'),
        t(
          '接入自己的 API，在侧栏里让助手修改当前页面或场景',
          'Connect your own API and ask Sidekick to edit the current page or scene',
          '自分の API を接続し、サイドバーからページやシーンの編集を依頼',
        ),
      ],
      [
        t('通过 Agent 完成迁移', 'Assisted migration', '移行をサポート'),
        t(
          '让 Agent 对照原工程，整理脚本、资源与场景的对应关系',
          'Map scripts, assets and scenes from an existing project',
          '元の脚本や素材とシーンの対応を整理',
        ),
      ],
      [
        t('剧情和画稿由你把关', 'Creative control', '創作の主導権'),
        t(
          '只委托排版和工程搭建，保留原作的文字与画面',
          'Delegate layout and setup while preserving your words and art',
          'レイアウトや設定だけを任せ、原稿と絵を維持',
        ),
      ],
      [
        t('按需提供上下文', 'Choose the context', '必要な情報だけを共有'),
        t(
          '选择要附上的文件与场景，按模型服务商的条款处理数据',
          'Pick files and scenes to share under your provider’s terms',
          '添付するファイルとシーンを選択　データには提供元の規約が適用されます',
        ),
      ],
      [
        t('画布可见，逐项审批', 'Review changes', '変更を確認'),
        t(
          '在编辑器中查看改动，按权限设置审批工具操作',
          'Inspect edits in Studio and approve tool calls with permission controls',
          'エディターで変更を確認し、権限に応じて操作を承認',
        ),
      ],
    ],
    migration: [
      t("现已支持自 Ren'Py 迁移", "Move from Ren'Py", "Ren'Py から移行"),
      t(
        "通过 Ren2Leaf 和 Studio 插件，借助 Agent 分析已有项目，把 Ren'Py 脚本、场景和素材迁入 Studio　迁移后可在编辑器里逐段对照、试跑和调整",
        'Use Ren2Leaf and the Studio plugin to analyze your existing project with an agent — Bring scripts, scenes and assets into Studio, then compare and test each scene',
        'Ren2Leaf と Studio プラグインで既存の脚本、シーン、素材を解析して移行　シーンごとに比較し、動作を確認できます',
      ),
      t('阅读迁移教程', 'Migration guide', '移行ガイド'),
    ],
    steam: [
      t('Steam 上架合规', 'Publishing on Steam', 'Steam での公開'),
      t(
        '准备上架时，请区分辅助开发工具与玩家实际接触到的生成内容　根据游戏的实际情况填写内容调查表，分别核对预生成内容和运行时生成内容的披露要求　具体以 Steamworks 最新文档为准',
        'When completing the Content Survey, distinguish development tools from generated content players experience — Check Steamworks for the current disclosure requirements for pre-generated and live-generated content',
        '開発支援ツールとプレイヤーが接する生成コンテンツを区別し、コンテンツ調査票に回答してください　事前生成とライブ生成の開示要件は最新の Steamworks 文書をご確認ください',
      ),
      t('阅读 Steamworks 文档', 'Read Steamworks docs', 'Steamworks 文書を読む'),
    ],
    skills: [
      t('从技能开始', 'Start with Skills', 'スキルから始める'),
      t(
        'NarraLeaf Studio 提供标准 Skill，包括 NarraLeaf Studio 操作指南、Studio 插件开发指南以及 NarraLeaf React 程序指南\n不再晕头转向，让辅助也能快人一步',
        'NarraLeaf Studio provides standard Skills for using Studio, building Studio plugins and programming with NarraLeaf React — Give your agent the guidance it needs to help you faster',
        'NarraLeaf Studio の標準スキルには、Studio の操作、プラグイン開発、NarraLeaf React でのプログラミングのガイドが含まれます　エージェントが手順を把握し、すばやく作業をサポートします',
      ),
      t('安装 NarraLeaf Skills', 'Install NarraLeaf Skills', 'NarraLeaf Skills をインストール'),
    ],
    pro: t(
      '为专业级工程设计\n从第一部同人短篇到全平台商业大作，不必换引擎',
      'Built for production\nOne engine from short story to commercial release',
      '本格的な開発のために\n初めての短編からマルチプラットフォームの商業作品まで',
    ),
    proText: t(
      '当作品越来越大，难题往往出现在剧本之外\n多人改稿、译文审校、版本管理与分平台打包，都能在同一套工程里完成\n像现代软件一样制作视觉小说，这就是 Studio 的初衷',
      'Larger games bring challenges beyond writing\nKeep reviews, translations, version history and platform builds in the same project',
      '規模が大きくなると、脚本以外の仕事も増えていきます\n共同編集、翻訳の確認、履歴管理、各環境へのビルドを一つのプロジェクトで',
    ),
    cards: [
      [
        t('一次制作，全平台商业交付', 'One project, multiple platforms', '一つの作品を各環境へ'),
        t(
          '为 Windows、macOS、Linux、Web、Android 和 iOS 配置发行目标，也可以导出到 NarraLeaf Player　同一工程可分别打包体验版、正式版和 DLC，图标、签名与内容保护在一个窗口里完成',
          'Configure Windows, macOS, Linux, web, Android, iOS and NarraLeaf Player builds — Package demos, releases and DLC separately, with icons, signing and content protection in one window',
          'Windows、macOS、Linux、Web、Android、iOS、NarraLeaf Player に対応　体験版、製品版、DLC を別々にパックし、アイコン、署名、コンテンツ保護を一つの画面で設定できます',
        ),
      ],
      [
        t('完整插件体系', 'Plugin support', 'プラグイン対応'),
        t(
          '从商店安装社区插件，或从文件夹加载团队内部工具　节点、控件、语言包与 Agent 工具都能随项目启用，权限会在安装前列清',
          'Install community plugins from the store or load internal tools from a folder — Nodes, controls, language packs and agent tools follow each project, with permissions listed before install',
          'ストアからコミュニティ製プラグインを導入し、社内ツールはフォルダーから追加　ノード、UI 部品、言語パック、Agent ツールをプロジェクトごとに有効化し、権限はインストール前に確認できます',
        ),
      ],
      [
        t('多语言翻译表与独立配音管线', 'Translation and voice tracks', '翻訳と多言語ボイス'),
        t(
          '并排校对原文与译文，通过 CSV、XLIFF、PO 或 JSON 与译者交换文本　每种语言独立管理配音，同一句台词可以拥有不同的声音',
          'Review translations alongside the source, exchange CSV, XLIFF, PO or JSON files and manage separate recordings for every language',
          '原文と訳文を並べて校正し、CSV、XLIFF、PO、JSON で受け渡し　音声は言語ごとに管理できます',
        ),
      ],
      [
        t('看得懂的版本控制', 'Readable version history', '読みやすい変更履歴'),
        t(
          '自动保存场景快照，逐行对照新增、删除与改写　接入 NarraLeaf Team 后，还能同步提交记录，并在具体台词旁讨论、标记待办或已解决',
          'Keep automatic scene snapshots and compare added, removed or rewritten lines — Connect NarraLeaf Team to sync commits and discuss specific lines with to-do and resolved threads',
          'シーンのスナップショットを自動作成し、追加・削除・書き換えを行単位で比較　NarraLeaf Team と接続するとコミットを同期し、台詞ごとにコメントや ToDo、解決状態を管理できます',
        ),
      ],
      [
        t('不设天花板的扩展', 'Go further with code', 'コードでさらに拡張'),
        t(
          '用 TypeScript 编写自定义逻辑，使用命令行在持续集成环境中自动构建发行包',
          'Write custom logic in TypeScript and automate release builds with the command line in CI',
          'TypeScript で独自の処理を書き、CLI と CI でビルドを自動化',
        ),
      ],
      [
        t('核心稳定，边界清楚', 'Separate concerns', '分かりやすいプロジェクト構成'),
        t(
          '剧情、界面、逻辑和资源分开管理　美术调整对话框时，编剧也能继续润色下一场戏',
          'Keep story, UI, logic and assets separate — A designer can refine the dialogue box while a writer edits the next scene',
          '物語、画面、ロジック、素材を分けて管理　会話枠の調整と次のシーンの執筆を並行できます',
        ),
      ],
      [
        t('从模板开始，不从零搭工程', 'Start from a ready project', 'テンプレートから開始'),
        t(
          '从空白工程或自带标准界面与示例故事的骨架起步　也可以导入现有的 Studio 项目包，或直接从版本控制服务器克隆工程',
          'Start blank or from a skeleton with ready-made screens and sample scenes — Import an existing Studio project package or clone directly from a version-control server',
          '空のプロジェクトか、標準画面とサンプルストーリー付きの骨組みから開始　Studio プロジェクトを読み込むか、バージョン管理サーバーから直接クローンすることもできます',
        ),
      ],
      [
        t('素材集中管理，引用一目了然', 'One asset library, fully accounted for', 'アセットを一元管理'),
        t(
          '把图片、音频、视频、字体与模型拖进统一资产库，按组整理　总览会列出引用数量与未使用体积，远程素材也会下载到本地，离线仍可继续',
          'Drop images, audio, video, fonts and models into one asset library and group them — The overview reports references and unused size, while remote assets are downloaded for offline work',
          '画像、音声、動画、フォント、モデルを一つのアセットライブラリへドラッグして整理　参照数と未使用サイズを一覧でき、リモート素材もローカルへ保存してオフラインで利用できます',
        ),
      ],
      [
        t('边改边看，问题现场定位', 'Edit and reload in the real runtime', '編集しながら実機で確認'),
        t(
          '在真实游戏运行时中试玩，改动剧情、界面、蓝图或素材后自动重新加载　可以从指定台词、场景或变量状态开始，并用调试面板定位问题',
          'Play in the real game runtime, then reload after editing story, UI, blueprints or assets — Start from a chosen line, scene or variable snapshot and trace issues in the debug panel',
          '実際のゲームランタイムで試遊し、ストーリーや画面、ブループリント、素材の変更を自動で再読み込み　指定した台詞、シーン、変数状態から開始し、デバッグパネルで問題を確認できます',
        ),
      ],
      [
        t('小修小补，不必重新下载整部游戏', 'Patch a release without a full download', '公開後の修正をパッチで配信'),
        t(
          '已经发布的桌面版本可以单独导出补丁，不必让玩家重新下载整个游戏　补丁携带新台词、场景、译文与素材，导出前还会统计可能受影响的存档',
          'Ship a separate patch for an already released desktop build without making players download the whole game again — Patches carry new lines, scenes, translations and assets, with save-impact checks before export',
          '公開済みのデスクトップ版には個別のパッチを書き出せ、ゲーム全体を再ダウンロードさせずに更新可能　新しい台詞、シーン、翻訳、素材を含め、書き出し前にセーブへの影響を確認できます',
        ),
      ],
      [
        t('一处改名，引用全同步', 'Rename once, update every reference', '改名は一度で、参照もまとめて更新'),
        t(
          '变量、标签、场景或角色改名时，先确认所有会改变的引用　一次写入，一步撤销，按 id 指向的蓝图节点自动跟随',
          'Renaming a variable, label, scene or character previews every reference that will change — Write them in one step, undo in one, and id-based blueprint links follow automatically',
          '変数、ラベル、シーン、キャラクターの名前を変えると、変更される参照を一覧で確認してから一括で書き込み　取り消しは一度で完了し、ID で参照するブループリントのノードも自動で追従します',
        ),
      ],
      [
        t('600 多个蓝图节点，玩法连出来', '600+ blueprint nodes, connect your gameplay', '600 種類以上のノードで、遊びを組み立てる'),
        t(
          '把界面、变量、计时与输入连成可视化逻辑，不写代码也能把交互做成玩法',
          'Wire screens, variables, timers and input into visual logic — no code needed to turn an interaction into gameplay',
          '画面、変数、タイマー、入力をビジュアルな論理でつなぎ、コードを書かずにインタラクションを遊びにできます',
        ),
      ],
    ],
    own: t('你的作品，完全属于你', 'Your work belongs to you', 'あなたの作品は、あなたのもの'),
    ownText: t(
      'Studio 以 MPL-2.0 协议开放源代码，本体免费使用\n无需买断引擎，无需支付平台分成，个人和商业工作室都能使用\n工程保存在本地，离线也能继续创作',
      'Studio is free and open source under MPL-2.0\nNo engine purchase or royalties, for individuals and studios alike\nProjects stay on your device so you can keep working offline',
      'Studio は MPL-2.0 のオープンソース　無料で利用できます\n個人でも企業でもエンジンの購入やロイヤリティは不要\nプロジェクトはローカルに保存され、オフラインでも制作できます',
    ),
    license: t('了解授权相关内容', 'Explore licensing', 'ライセンスについて'),
    faqTitle: t('常见问题', 'Frequently asked questions', 'よくある質問'),
    faqText: t(
      '从安装 Studio 到发布游戏，解答你关于制作与商用的疑问',
      'What to know before you start creating and selling games with Studio',
      'Studio のインストールからゲームの制作・販売まで、よくある疑問にお答えします',
    ),
    faq: [
      [
        t('不会写代码，也能做视觉小说吗？', 'Can I make a visual novel without coding?', 'プログラミングが初めてでもゲームを完成させられますか？'),
        t(
          '可以，在故事编辑器里写对白、添加选项，在画布上摆放立绘和按钮　想让选择影响结局，可以用蓝图记录好感度，再根据数值进入不同的剧情分支',
          'Write dialogue and choices in the story editor, then arrange characters and buttons on the canvas — To give players different endings, use blueprints to track affinity and branch the story based on its value',
          'はい、ストーリーエディターで台詞と選択肢を書き、キャンバスに立ち絵やボタンを配置できます　選択によって結末を変えたいときは、ブループリントで好感度を記録し、その値に応じて物語を分岐させます',
        ),
      ],
      [
        t('用 Studio 做的游戏可以卖吗？', 'Can I sell games made with NarraLeaf Studio?', 'NarraLeaf Studio で作ったゲームは販売できますか？'),
        t(
          '可以，NarraLeaf 不收取授权费，也不参与销售分成　发行时请保留导出包中的许可文件　使用第三方素材、插件或模板时，还需遵守各自的授权条款',
          'NarraLeaf charges no licensing fees or royalties — Keep the license files included in the exported game and follow the terms for any third-party assets, plugins or templates you use',
          'はい、NarraLeaf へのライセンス料やロイヤリティの支払いは不要です　書き出したゲームに含まれるライセンスファイルは残し、外部の素材、プラグイン、テンプレートはそれぞれの利用条件に従ってください',
        ),
      ],
      [
        t('哪些电脑可以安装 Studio？', 'Which computers can run Studio?', 'Studio はどのパソコンで使えますか？'),
        t(
          'Studio 支持 Windows 10 和 11（x64）、搭载 Apple 芯片且运行 macOS 11 或更高版本的 Mac，以及 Linux（x86_64，AppImage）',
          'Studio runs on Windows 10 and 11 (x64), Apple silicon Macs with macOS 11 or later, and Linux (x86_64, AppImage)',
          'Windows 10・11（x64）、macOS 11 以降の Apple シリコン搭載 Mac、Linux（x86_64、AppImage 形式）に対応しています',
        ),
      ],
      [
        t('做好游戏后，可以发布到哪些平台？', 'Where can I publish my game?', '完成したゲームはどの環境向けに書き出せますか？'),
        t(
          '同一个工程可以导出 Windows、macOS、Linux、Android 和 iOS 版本，也可以生成能在浏览器里游玩的 Web 版，或导出供 NarraLeaf Player 加载的游戏包',
          'From one project, you can build for Windows, macOS, Linux, Android and iOS — You can also publish a web version that runs in a browser or export a game package for NarraLeaf Player',
          '同じプロジェクトから Windows、macOS、Linux、Android、iOS 向けに書き出せます　ブラウザで遊べる Web 版や、NarraLeaf Player 用のゲームパッケージも作成できます',
        ),
      ],
      [
        t('断网后还能继续制作吗？', 'Can I work offline?', 'オフラインでも制作できますか？'),
        t(
          '可以，工程保存在本地，离线时也能写剧情、调整界面和试玩游戏　下载新插件或与远程团队服务器同步时需要连接网络',
          'Studio saves projects on your computer, so you can write scenes, edit screens and playtest offline — You need a connection to download new plugins or sync with a remote team server',
          'はい、プロジェクトはパソコンに保存されるので、オフラインでもシナリオの執筆、画面の編集、テストプレイができます　プラグインのダウンロードやリモートサーバーとの同期にはネットワーク接続が必要です',
        ),
      ],
    ],
    last: t('最后一步，开始制作', 'Ready to create?', 'さあ、制作を始めよう'),
    lastText: t(
      '下载免费开源的 NarraLeaf Studio 2.0\n开始制作属于你的故事！',
      'Download the free, open-source NarraLeaf Studio 2.0 and start your story',
      '無料の NarraLeaf Studio 2.0 をダウンロードして、あなただけの物語を作りましょう',
    ),
    react: [
      t(
        '要在 React 网页里嵌入交互剧情？',
        'Adding a story to a React app?',
        'React に物語を埋め込むには？',
      ),
      t(
        '零 Canvas 依赖 · 100% TypeScript · 了解 NarraLeaf-React',
        'No Canvas dependency · 100% TypeScript · NarraLeaf-React',
        'Canvas 不要 · 100% TypeScript · NarraLeaf-React',
      ),
    ],
    project: [
      t(
        '了解 Studio、Team、Player 与 React 全链路',
        'Explore Studio, Team, Player and React',
        'Studio、Team、Player、React を知る',
      ),
      t(
        '一套现代工具链，贯通创作、协作与多端交付 · 查看 NarraLeaf Project',
        'From creation to collaboration and distribution · NarraLeaf Project',
        '制作から共同作業、配信まで · NarraLeaf Project',
      ),
    ],
    credit: t(
      '官网部分展示立绘由 ©noranekogames 提供',
      'Selected character art ©noranekogames',
      '一部の立ち絵提供 ©noranekogames',
    ),
    controls: {
      language: t('切换语言', 'Change language', '言語を切り替える'),
      theme: t('显示模式', 'Display mode', '表示モード'),
      themeDark: t('深色模式', 'Dark mode', 'ダークモード'),
      themeLight: t('浅色模式', 'Light mode', 'ライトモード'),
      themeSystem: t('跟随系统', 'System', 'システム'),
      close: t('关闭', 'Close', '閉じる'),
      pause: t('暂停', 'Pause', '一時停止'),
      play: t('播放', 'Play', '再生'),
      expand: t('放大查看', 'Expand', '拡大表示'),
      fit: t('适应窗口', 'Fit to window', '全体表示'),
      replay: t('重新播放', 'Replay', '最初から再生'),
      pan: t('左右滑动查看蓝图', 'Swipe to explore the blueprint', '左右にスワイプして表示'),
    },
    sections: {
      tryIt: t('体验互动示例', 'Try the demos', 'デモを試す'),
      skip: t('跳过导览', 'Skip tour', '紹介をスキップ'),
    },
    menu: t('菜单', 'Menu', 'メニュー'),
  };
}
export type Copy = ReturnType<typeof homepage>;
