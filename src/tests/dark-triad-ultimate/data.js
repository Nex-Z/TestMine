export const testData = {
    id: 'dark-triad-ultimate',
    title: '暗黑三角人格极夜测写',
    description: '当所有道德滤镜被剥离，你心底藏着怎样迷人又致命的恶之花？解码你潜意识中为了生存和掠夺愿意付出的底线。这是一场灵魂的走夜路。',
    ui: {
        primaryColor: '#8a2387',
        bgColorStart: '#0f0c29',
        bgColorEnd: '#24243e'
    },
    dimensions: [
        { id: 'Machiavellianism', name: '马基雅维利权谋' },
        { id: 'Narcissism', name: '深渊自恋狂热' },
        { id: 'Psychopathy', name: '冰冷精神病态' }
    ],
    questions: [
        {
            id: 1,
            text: "在一个利益巨大但边界模糊的灰色地带，只要动点隐秘手脚就能合法毁掉竞争对手且获利百万。你的核心想法是：",
            options: [
                { text: "“我怎么能做这种败坏道德的事，绝对不能越界。”", scores: { Machiavellianism: -3, Psychopathy: -2 } },
                { text: "“我已经迫不及待想看到他像虫子一样被碾死，这太刺激了！”", scores: { Psychopathy: 3, Narcissism: 1 } },
                { text: "“我不屑于偷鸡摸狗，我要在光明正大的舞台上彻底摧毁他。”", scores: { Narcissism: 3, Machiavellianism: -1 } },
                { text: "“商业里没有私仇，他只是可以被清理的错误代码，马上清扫痕迹。”", scores: { Machiavellianism: 3, Psychopathy: 1 } }
            ]
        },
        {
            id: 2,
            text: "面对团队里一个极其勤恳但能力极度平庸的“老黄牛”同事，一旦他的失误可能毁掉你的项目：",
            options: [
                { text: "当众暴怒羞辱他，让他知道自己有多蠢，然后立刻将他踢出局。", scores: { Narcissism: 2, Psychopathy: 2 } },
                { text: "表面温柔安慰他，背地里却迅速把甩锅证据指向他，让他一个人顶雷。", scores: { Machiavellianism: 3, Narcissism: 0 } },
                { text: "叹气并尽量帮他补救，毕竟他平时对我不错，不忍心看他被开除。", scores: { Machiavellianism: -3, Psychopathy: -3 } },
                { text: "看着他绝望求助的姿态，内心里升起一种冷酷的快感。", scores: { Psychopathy: 3, Narcissism: 1 } }
            ]
        },
        {
            id: 3,
            text: "如果你不幸做了一件事伤害了极度信任你的好朋友，当他哭着质问你时：",
            options: [
                { text: "敷衍地道歉，内心觉得他太矫情：“多大点事，我不就是为了赢吗”。", scores: { Psychopathy: 3 } },
                { text: "陷入深深的自责与痛苦，甚至想要立刻扇自己两巴掌来谢罪。", scores: { Psychopathy: -3, Machiavellianism: -2 } },
                { text: "巧妙运用话术，把原因归咎于“是你之前没做好才逼我这样的”，让他反感愧疚。", scores: { Machiavellianism: 3, Narcissism: 2 } },
                { text: "觉得很不耐烦：“我能屈尊跟你做朋友已经是恩赐，还敢来烦我”。", scores: { Narcissism: 3 } }
            ]
        },
        {
            id: 4,
            text: "初次加入一个极具含金量的新圈子或群组时，你下意识的社交策略是：",
            options: [
                { text: "低调而热情地打招呼，希望能快速融入并交到新朋友。", scores: { Machiavellianism: -2, Narcissism: -2 } },
                { text: "像深海扫描仪一样，几分钟内精准锁定谁最有权力，开始针对性结交。", scores: { Machiavellianism: 3 } },
                { text: "抛出几个极具冲击力的危险话题，单纯为了享受众人震惊被激怒的表情。", scores: { Psychopathy: 3 } },
                { text: "用不经意的手段展示我优渥的背景和品味，确保一开场就是焦点。", scores: { Narcissism: 3 } }
            ]
        },
        {
            id: 5,
            text: "别人眼中的“撒谎”，对你而言真正的定义其实是：",
            options: [
                { text: "可耻的行径。一旦撒谎我就会坐立不安，绝不干这种事。", scores: { Machiavellianism: -3, Psychopathy: -2 } },
                { text: "我只是稍微修饰了我完美不容亵渎的形象而已，他们根本不配懂。", scores: { Narcissism: 3 } },
                { text: "一种为了避免毫无意义的麻烦而准备的低成本社交润滑剂。", scores: { Machiavellianism: 1, Psychopathy: 1 } },
                { text: "一把极度趁手的万能钥匙。为达目的，这仅是最快的一种黑客手段。", scores: { Machiavellianism: 3, Psychopathy: 2 } }
            ]
        },
        {
            id: 6,
            text: "无意间刷到一个极度惨烈的灾难或事故监控录像，你的第一反应通常是：",
            options: [
                { text: "毛骨悚然，眼角泛酸，赶紧划走不敢多看。", scores: { Psychopathy: -3 } },
                { text: "虽然觉得可怜，但立刻转发给我在乎的人当作安全教育素材。", scores: { Machiavellianism: -1, Psychopathy: -1 } },
                { text: "觉得无感甚至开始挑错：“这司机太蠢了，换我绝对轻松躲开”。", scores: { Narcissism: 3, Psychopathy: 1 } },
                { text: "聚精会神地反复倒退观看那个毁灭的瞬间，觉得极具视觉冲击力。", scores: { Psychopathy: 3 } }
            ]
        },
        {
            id: 7,
            text: "职场升职白热化阶段，你偶然发现竞争对手的机密文件抽屉没锁，你会：",
            options: [
                { text: "正人君子般帮他顺手带上。我不屑于做这种下作的事。", scores: { Machiavellianism: -3 } },
                { text: "鄙视他如此低级的失误，但也懒得看，我的硬核实力足够碾压他。", scores: { Narcissism: 3 } },
                { text: "迅速用手机全部拍照，伪装无事发生。拿到核弹级筹码永远不嫌多。", scores: { Machiavellianism: 3 } },
                { text: "坏心眼地把文件里最核心的一页悄悄抽走，期待明天汇报时他崩溃的好戏。", scores: { Psychopathy: 3 } }
            ]
        },
        {
            id: 8,
            text: "当别人痛彻心扉地向你倾诉情感创伤时：",
            options: [
                { text: "心里狂翻白眼觉得不可理喻：“这种破情绪为什么要浪费我宝贵的时间？”", scores: { Narcissism: 3, Psychopathy: 1 } },
                { text: "虽然内心毫无波澜，但我会完美演出深度共情的表情，以套取对方的信任。", scores: { Machiavellianism: 3 } },
                { text: "被他的情绪深深感染，甚至连自己都觉得鼻酸想陪他大哭一场。", scores: { Psychopathy: -3 } },
                { text: "感觉到一种隐秘的权力快感——“看啊，他在我面前就像条狗一样求安慰”。", scores: { Psychopathy: 3, Narcissism: 1 } }
            ]
        },
        {
            id: 9,
            text: "你对世俗“规则”的真实理解是：",
            options: [
                { text: "保护极其弱小者的神圣防波堤，一辈子绝不逾越。", scores: { Machiavellianism: -3, Psychopathy: -2 } },
                { text: "平庸凡庸者拿来互相设限的底线，像我这种卓越的人天生就是用来打破的。", scores: { Narcissism: 3 } },
                { text: "具操作性的游戏补丁，我极其热衷在规则盲区反复横跳套利。", scores: { Machiavellianism: 3 } },
                { text: "一张随时可以撕碎的手纸。欲望不够时甚至可以直接烧了助兴。", scores: { Psychopathy: 3 } }
            ]
        },
        {
            id: 10,
            text: "在深度的亲密恋爱关系里，你绝不能容忍对方：",
            options: [
                { text: "企图深入探查我的隐私密码。我的核心秘密池不容任何人碰触。", scores: { Machiavellianism: 3 } },
                { text: "在外人或私下指出我的缺点，且没有展现出极度仰慕的崇拜感。", scores: { Narcissism: 3 } },
                { text: "极其平庸无聊。我需要他给我带来致命的过山车般的刺激感。", scores: { Psychopathy: 3 } },
                { text: "对我冷漠、忽冷忽热，这会让我毫无安全感甚至变得卑微。", scores: { Narcissism: -3, Psychopathy: -2 } }
            ]
        },
        {
            id: 11,
            text: "一旦有个位高权重但愚蠢的人惹怒了你：",
            options: [
                { text: "强压怒火，像蜘蛛一样隐忍结网，等几年后一击致命让他彻底家破人亡。", scores: { Machiavellianism: 3 } },
                { text: "当场掀桌子暴怒，不管死活地用最痛的伤疤把他踩成泥。", scores: { Psychopathy: 3, Narcissism: 1 } },
                { text: "冷笑一声，觉得这头猪根本不配做我对手，只会高维俯视看他小丑跳舞。", scores: { Narcissism: 3 } },
                { text: "极度害怕，唯唯诺诺赔笑，生怕他马上动用权力封杀我。", scores: { Machiavellianism: -2, Narcissism: -2, Psychopathy: -2 } }
            ]
        },
        {
            id: 12,
            text: "关于“复仇”，你觉得哪种形式才是最具艺术感的美学？",
            options: [
                { text: "宽恕才是最高级的复仇。被狗咬了没必要咬回去。", scores: { Machiavellianism: -3, Psychopathy: -3 } },
                { text: "毫无征兆且狂野血腥的当场物理或社会毁灭！要的就是破坏的爽感。", scores: { Psychopathy: 3 } },
                { text: "精心设计漫长连环局，让他毫无知觉地亲自把心血送进绞肉机。", scores: { Machiavellianism: 3 } },
                { text: "以光速在他擅长的领域登顶封神，用耀眼的成就刺瞎他的眼睛。", scores: { Narcissism: 3 } }
            ]
        },
        {
            id: 13,
            text: "如果有一枚逆天神戒，戴上后可以隐身作恶且永远无报应，第一天你会：",
            options: [
                { text: "去死对头背后猛推一把，看着他掉进深渊，欣赏恐惧的表情。", scores: { Psychopathy: 3 } },
                { text: "实现我最天才、最不讲伦理的疯狂实验，打造只属于我的独立王国。", scores: { Narcissism: 3 } },
                { text: "潜入权贵的金库底端窃取他们所有的黑料，进行最高维度的隐秘勒索操控。", scores: { Machiavellianism: 3 } },
                { text: "根本不敢用，甚至想丢进深海。这种绝对的作恶诱惑迟早反噬我的灵魂。", scores: { Machiavellianism: -3, Psychopathy: -3, Narcissism: -2 } }
            ]
        },
        {
            id: 14,
            text: "你在观察别人的眼神和微表情时，眼睛里流露出的往往是：",
            options: [
                { text: "如计算机般冰冷衡量对方社会利用价值的打量视线。", scores: { Machiavellianism: 3 } },
                { text: "极度空洞冷漠，看待对方犹如死物一般令人发寒的注视。", scores: { Psychopathy: 3 } },
                { text: "高傲且充满睥睨的视线，仿佛在座的各位全是垃圾。", scores: { Narcissism: 3 } },
                { text: "躲闪温和，生怕得罪任何一个路人的无害小狗眼神。", scores: { Machiavellianism: -2, Psychopathy: -2, Narcissism: -2 } }
            ]
        },
        {
            id: 15,
            text: "这场直达你内心暗黑三角深渊的审问即将结束，你最真实的反馈是：",
            options: [
                { text: "手心出冷汗，觉得这套题太阴暗尖锐，根本不该存在。", scores: { Machiavellianism: -2, Psychopathy: -2, Narcissism: -1 } },
                { text: "非常享受，就像潜伏极久的猛兽得到了释放空间，甚至意犹未尽。", scores: { Psychopathy: 3 } },
                { text: "冷笑一声，这简陋的算法不配测算出我真正的极限实力和城府。", scores: { Narcissism: 3, Machiavellianism: 1 } },
                { text: "微微一笑，我只不过是从中挑选了最具伪装性、看似最完美的答案罢了。", scores: { Machiavellianism: 3 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        if (scores.Machiavellianism >= 15 && scores.Narcissism >= 12 && scores.Psychopathy >= 10) {
            return 'SHADOW_TYRANT';
        } else if (scores.Narcissism >= 18 && scores.Psychopathy >= 15 && scores.Machiavellianism < 5) {
            return 'PSYCHOPATHIC_NARCISSIST';
        } else if (scores.Machiavellianism >= 18 && scores.Psychopathy <= 5 && scores.Narcissism <= 5) {
            return 'MACHIAVELLIAN_MASTERMIND';
        } else if (scores.Psychopathy >= 18) {
            return 'BLOODTHIRSTY_MANIAC';
        } else if (scores.Machiavellianism <= -10 && scores.Psychopathy <= -10) {
            return 'INNOCENT_PREY';
        } else {
            return 'DARK_ECHO';
        }
    },

    resultTypes: [
        {
            id: 'SHADOW_TYRANT',
            title: '万鬼至尊·暗影暴君',
            tagline: '『在这腐臭的众生棋盘上，我是唯一的执棋黑死神。』',
            description: '这是暗黑三角被极度完美熔炼的终极体现。你拥有让世人仰望的高傲，碾碎世俗规则的血腥执行力，更具备操控一切却觉得凡人悲欢都很低端的冷酷。\n\n[判决警戒]：孤独与自我毁灭是暴君终极的归宿，小心玩火自焚。',
            tags: ['#绝对黑权', '#多面伪装', '#冰火同源']
        },
        {
            id: 'PSYCHOPATHIC_NARCISSIST',
            title: '深渊戏子·病态水仙',
            tagline: '『我这不可亵渎之颜，值得耗尽你们的血液来供养。』',
            description: '极端渴求膜拜的迷人暴徒。为了维护你易碎但狂妄的精英幻觉，你可以冷酷地摧毁所有的拦路者。你享受在对方的彻底毁灭中，折射出你不可一世的光芒。',
            tags: ['#癫狂病娇', '#极致剥削', '#致命诱惑']
        },
        {
            id: 'MACHIAVELLIAN_MASTERMIND',
            title: '诡面操盘手·绝对零度计算者',
            tagline: '『不要跟我谈道德，这只是一场利益置换的高阶算法。』',
            description: '一个摒弃了所有激情甚至是仇恨的纯粹机器。你习惯于在幕后编织庞大的骗局，把所有活人异化为你报表里的数字资源。没有任何情感能让你出错，这就是你最恐怖的地方。',
            tags: ['#高维织网', '#绝对冷漠', '#幕后黑手']
        },
        {
            id: 'BLOODTHIRSTY_MANIAC',
            title: '纯粹恶欲·嗜血狂徒',
            tagline: '『撕裂那些繁文缛节吧，我只是想要看到破坏和尖叫。』',
            description: '脱下所有的面具，你追求真正的破坏与刺激感。你从他人的痛苦和混乱中获取纯粹的快感，像是一头挣脱了锁链的野兽。',
            tags: ['#混乱邪恶', '#极限破坏', '#冲动危险']
        },
        {
            id: 'INNOCENT_PREY',
            title: '无暇羔羊·神选祭品',
            tagline: '『为什么这个世界上会有这么可怕的思想？』',
            description: '你的底色里几乎没有任何黑色的染料，这也意味你在这个残酷世界上是猎食者最喜欢吞噬的完美羔羊。极度容易被道德绑架、被欺骗、被当作养料榨干。',
            tags: ['#极度纯净', '#完美受害者', '#急需保护神']
        },
        {
            id: 'DARK_ECHO',
            title: '灰界行者·暗夜回响',
            tagline: '『我一半身在地狱，一半仰望星空。』',
            description: '你未能完全化成魔，但也早已失去纯真。你在道德的底线与欲望的诱惑夹层极度撕扯横跳，既想要好名声，又不想放弃诱人的利益果实，是一名合格的利己主义幸存者。',
            tags: ['#混沌灰度', '#利己防线', '#游走边缘']
        }
    ]
};
