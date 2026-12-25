import {
  Story,
  Scene,
  Character,
  Image,
  Menu,
  Transform,
  c,
  b,
  FadeIn,
  Dissolve,
  i,
} from 'narraleaf-react';
import { getImageProps } from 'next/image';
import room from '@/assets/react/room.jpg';
import outside from '@/assets/react/outside.jpg';
import narraSprite from '@/assets/react/narra.png';
import type { Locale } from '@/lib/i18n';

export function createIntroduction(locale: Locale) {
  // The runtime accepts a single URL. Use the 2x source for a 960px stage
  // so the image optimizer serves a compressed full-HD background.
  const roomUrl = getImageProps({ src: room, alt: '', width: 960 }).props.src;
  const outsideUrl = getImageProps({ src: outside, alt: '', width: 960 }).props.src;
  const t = <T>(copy: Record<Locale, T>) => copy[locale];
  const docsUrl = t({
    zh: 'https://www.narraleaf.com/zh/docs/narraleaf-react',
    en: 'https://www.narraleaf.com/docs/narraleaf-react',
    ja: 'https://www.narraleaf.com/ja/docs/narraleaf-react',
  });
  const story = new Story(
    t({
      zh: 'NarraLeaf-React 介绍',
      en: 'NarraLeaf-React Introduction',
      ja: 'NarraLeaf-React の紹介',
    }),
  );
  const mainScene = new Scene('introduction_scene', {
    background: 'white',
  });
  const functionScene = new Scene('function_scene', {
    background: outsideUrl,
  });
  const transitionScene = new Scene('transition_scene', {
    background: outsideUrl,
  });
  const narrator = new Character(t({ zh: '旁白', en: 'Narrator', ja: 'ナレーター' }));
  const narra = new Character('Narra');
  const narraImage = new Image({
    src: narraSprite.src,
    position: {
      xalign: 0.5,
      yalign: 0.4,
    },
    zoom: 0.6,
  });
  mainScene.action([
    mainScene.background.char(roomUrl, new FadeIn({ duration: 1000 })),
    narraImage.show({
      duration: 1000,
    }),
    narraImage.transform(
      Transform.create()
        .position({ yoffset: -30 })
        .commit({ duration: 300, ease: 'easeInOut' })
        .position({ yoffset: 0 })
        .commit({ duration: 300, ease: 'easeInOut' }),
    ),
    narrator
      .say(
        t({
          zh: '欢迎使用 NarraLeaf-React！',
          en: 'Welcome to NarraLeaf-React!',
          ja: 'NarraLeaf-React へようこそ！',
        }),
      )
      .say(
        t({
          zh: '这是一个轻量级且功能强大的 React 视觉小说框架',
          en: 'A lightweight and powerful visual novel framework for React',
          ja: 'React 向けの軽量で高機能なビジュアルノベルフレームワークです',
        }),
      ),
    narra
      .say(
        t({
          zh: '让我为您展示一些主要功能：',
          en: 'Let me show you some of our key features:',
          ja: '主な特徴をいくつか紹介しますね',
        }),
      )
      .say(
        t({
          zh: ['1. ', b('轻量级'), '：没有不必要的依赖和渲染库'],
          en: ['1. ', b('Lightweight'), ': No unnecessary dependencies and rendering library'],
          ja: ['1. ', b('軽量'), '：余分な依存関係や描画ライブラリはありません'],
        }),
      )
      .say(
        t({
          zh: ['2. ', b('可定制'), '：完全控制 UI'],
          en: ['2. ', b('Customizable'), ': Full control over UI'],
          ja: ['2. ', b('カスタマイズ自在'), '：UI を思いどおりに作れます'],
        }),
      )
      .say(
        t({
          zh: ['3. ', b('开发者友好'), '：使用 TypeScript 和 React 构建'],
          en: ['3. ', b('Developer-friendly'), ': Built with TypeScript and React'],
          ja: ['3. ', b('開発者にやさしい設計'), '：TypeScript と React で作られています'],
        }),
      )
      .say(
        t({
          zh: ['4. ', b('现代化'), '：支持现代网页特性'],
          en: ['4. ', b('Modern'), ': Supports modern web features'],
          ja: ['4. ', b('最新の Web 技術に対応'), 'しています'],
        }),
      ),
    Menu.prompt(
      t({
        zh: '您想了解更多吗？',
        en: 'Would you like to learn more?',
        ja: 'もっと詳しく知りたいですか？',
      }),
    )
      .choose(
        t({
          zh: '是的，让我看看更多功能！',
          en: 'Yes, show me more features!',
          ja: 'はい、ほかの機能も見てみたいです！',
        }),
        [
          narraImage.hide({ duration: 1000 }),
          mainScene.jumpTo(functionScene, { transition: new Dissolve({ duration: 1000 }) }),
        ],
      )
      .choose(
        t({ zh: '我去查看文档', en: "I'll check the documentation", ja: 'ドキュメントを読みます' }),
        [
          narra.say(
            t({
              zh: [
                '好的！访问我们的文档 ',
                b(c(docsUrl, '#40a8c5')),
                ' 获取详细指南',
              ],
              en: [
                'Sure! Visit our documentation at ',
                b(c(docsUrl, '#40a8c5')),
                ' for detailed guides',
              ],
              ja: [
                'わかりました！ 詳しい使い方は ',
                b(c(docsUrl, '#40a8c5')),
                ' のドキュメントをご覧ください',
              ],
            }),
          ),
        ],
      ),
  ]);
  functionScene.action([
    Menu.prompt(
      t({ zh: '您想了解什么？', en: 'What do you want to learn?', ja: 'どの機能を見てみますか？' }),
    )
      .choose(t({ zh: '图片', en: 'Image', ja: '画像' }), [
        narraImage.show({ duration: 1000 }),
        narra
          .say(
            t({
              zh: '这是 Narra，我们游戏中的一个角色',
              en: 'This is Narra, a character in our game',
              ja: 'こちらはゲームに登場するキャラクター、Narra です',
            }),
          )
          .say(
            t({
              zh: '您可以对她的图片应用各种效果',
              en: 'You can apply a variety of effects to her image',
              ja: '立ち絵にはさまざまな効果を加えられます',
            }),
          )
          .say(
            t({
              zh: [b('Transform'), ' 允许您改变她的位置、缩放和旋转等'],
              en: [
                b('Transform'),
                ' allows you to change her position, scale, rotation and more',
              ],
              ja: [
                b('Transform'),
                ' を使うと、立ち絵を移動したり、拡大・縮小したり、回転させたりできます',
              ],
            }),
          ),
        narraImage.transform(
          Transform.create()
            .position({ xoffset: 100 })
            .commit({ duration: 300, ease: 'easeInOut' })
            .position({ xoffset: 0 })
            .commit({ duration: 300, ease: 'easeInOut' })
            .zoom(0.8)
            .opacity(0.5)
            .commit({ duration: 300, ease: 'easeInOut' })
            .zoom(0.6)
            .opacity(1)
            .commit({ duration: 300, ease: 'easeInOut' })
            .rotation(10)
            .commit({ duration: 300, ease: 'easeInOut' })
            .rotation(0)
            .commit({ duration: 300, ease: 'easeInOut' }),
        ),
        narraImage.hide({ duration: 1000 }),
        functionScene.jumpTo(transitionScene, { transition: new Dissolve({ duration: 1000 }) }),
      ])
      .choose(t({ zh: '角色', en: 'Character', ja: 'キャラクター' }), [
        narra
          .say(
            t({
              zh: '角色控制对话行为',
              en: 'Character controls the dialog behavior',
              ja: 'Character で会話の動作を制御できます',
            }),
          )
          .say(
            t({
              zh: '您可以为对话添加文本样式',
              en: 'You can add text style to the dialog',
              ja: 'セリフの文字を装飾することもできます',
            }),
          )
          .say(
            t({
              zh: [b('c'), ' 用于为文本添加', c('颜色', 'yellow')],
              en: [b('c'), ' is used to add ', c('color', 'yellow'), ' to the text'],
              ja: [b('c'), ' で文字に', c('色', 'yellow'), 'を付けられます'],
            }),
          )
          .say(
            t({
              zh: [b('b'), ' 用于为文本添加', b('粗体')],
              en: [b('b'), ' is used to add ', b('bold'), ' to the text'],
              ja: [b('b'), ' で文字を', b('太字'), 'にできます'],
            }),
          )
          .say(
            t({
              zh: [b('i'), ' 用于为文本添加', i('斜体')],
              en: [b('i'), ' is used to add ', i('italic'), ' to the text'],
              ja: [b('i'), ' で文字を', i('斜体'), 'にできます'],
            }),
          ),
        functionScene.jumpTo(transitionScene),
      ])
      .choose(t({ zh: '场景', en: 'Scene', ja: 'シーン' }), [
        narra
          .say(
            t({
              zh: '场景是您故事的构建块',
              en: 'Scenes are the building blocks of your story',
              ja: 'シーンは物語を構成する基本単位です',
            }),
          )
          .say(
            t({
              zh: '您可以创建多个场景并在它们之间切换',
              en: 'You can create multiple scenes and switch between them',
              ja: '複数のシーンを作って、切り替えながら物語を進められます',
            }),
          )
          .say(
            t({
              zh: '每个场景都可以有自己的背景、角色和动作',
              en: 'Each scene can have its own background, characters, and actions',
              ja: '背景やキャラクター、アクションはシーンごとに設定できます',
            }),
          ),
        functionScene.background.char(roomUrl, new FadeIn({ duration: 1000 })),
        narra.say(
          t({
            zh: '您可以使用平滑过渡来改变背景',
            en: 'You can change backgrounds with smooth transitions',
            ja: 'トランジションを使うと、背景が滑らかに切り替わります',
          }),
        ),
        functionScene.background.char(
          outsideUrl,
          new FadeIn({ duration: 1000, offset: [50, 50] }),
        ),
        functionScene.jumpTo(transitionScene),
      ])
      .choose(t({ zh: '菜单', en: 'Menu', ja: 'メニュー' }), [
        narra
          .say(
            t({
              zh: '菜单允许您创建交互式选择',
              en: 'Menus allow you to create interactive choices',
              ja: 'メニューを使うと、プレイヤーに選択肢を提示できます',
            }),
          )
          .say(
            t({
              zh: '您可以根据用户选择创建分支故事',
              en: 'You can create branching stories based on user choices',
              ja: '選んだ内容に応じて物語を分岐させられます',
            }),
          ),
        Menu.prompt(
          t({
            zh: '试试嵌套菜单！',
            en: 'Try a nested menu!',
            ja: '入れ子になったメニューを試してみましょう！',
          }),
        )
          .choose(t({ zh: '选项 1', en: 'Option 1', ja: '選択肢 1' }), [
            narra
              .say(
                t({
                  zh: '您选择了选项 1！',
                  en: 'You chose Option 1! ',
                  ja: '選択肢 1 を選びました！',
                }),
              )
              .say(
                t({
                  zh: '菜单可以嵌套以创建复杂的决策树',
                  en: 'Menus can be nested to create complex decision trees',
                  ja: 'メニューを入れ子にすると、複雑な分岐も作れます',
                }),
              ),
          ])
          .choose(t({ zh: '选项 2', en: 'Option 2', ja: '選択肢 2' }), [
            narra
              .say(
                t({
                  zh: '您选择了选项 2！',
                  en: 'You chose Option 2! ',
                  ja: '選択肢 2 を選びました！',
                }),
              )
              .say(
                t({
                  zh: '每个选择都可以触发不同的故事分支',
                  en: 'Each choice can trigger different story branches',
                  ja: '選択肢ごとに違う物語を展開できます',
                }),
              ),
          ]),
        functionScene.jumpTo(transitionScene),
      ])
      .choose(i(t({ zh: '还有更多！', en: 'And more!', ja: 'ほかにもいろいろ！' })), [
        narraImage.show({ duration: 1000 }),
        narra.say(
          t({
            zh: ['更多信息，请访问 ', b(c(docsUrl, '#40a8c5'))],
            en: ['For more information, please visit ', b(c(docsUrl, '#40a8c5'))],
            ja: ['詳しくは ', b(c(docsUrl, '#40a8c5')), ' をご覧ください'],
          }),
        ),
      ]),
  ]);
  transitionScene.action([transitionScene.jumpTo(functionScene)]);
  story.entry(mainScene);
  return story;
}
