export const testData = {
    id: 'mental-age-ultimate',
    title: '心理年龄测试',
    description: '时间偷走的只是胶原蛋白，真正让你老去的是神经突触的固化。通过15个高精度生活情境剥析，精准测算你大脑皮层的真实年龄段。',
    ui: {
        primaryColor: '#ff7e67',
        bgColorStart: '#2b2d42',
        bgColorEnd: '#1a1b26'
    },
    dimensions: [
        { id: 'Curiosity', name: '探索与好奇心' },
        { id: 'Resilience', name: '抗压与情绪稳定' },
        { id: 'Worldview', name: '世界观成熟度' }
    ],
    questions: [
        {
            id: 1,
            text: "周末如果你完全没有任何安排和打扰，你最倾向于：",
            options: [
                { text: "立刻收拾包出门，去一个从没去过的街区探险或看展。", scores: { Curiosity: 3, Worldview: -1 } },
                { text: "约三两知己，找个安静的咖啡馆或酒馆深度聊天。", scores: { Curiosity: 1, Resilience: 2 } },
                { text: "拉上窗帘，一个人在家疯狂补觉、看剧或者大扫除。", scores: { Resilience: 3, Curiosity: -2 } },
                { text: "去最热闹、音乐最爆炸的地方熬一个通宵彻底释放。", scores: { Curiosity: 2, Worldview: -2 } }
            ]
        },
        {
            id: 2,
            text: "当你突然遇到一个极具挑战且你完全不擅长的新任务时：",
            options: [
                { text: "感到极度焦虑恐慌，第一反应是搞砸了怎么办，想找人求助。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "虽然觉得烦躁，但会强迫自己冷静下来，迅速列出解决清单。", scores: { Resilience: 3, Worldview: 2 } },
                { text: "觉得这是一次非常兴奋的升级打怪机会，迫不及待想尝试。", scores: { Curiosity: 3, Resilience: 1 } },
                { text: "面无表情地接受，用过往的经验生搬硬套对付过去就算了。", scores: { Curiosity: -3, Resilience: 2 } }
            ]
        },
        {
            id: 3,
            text: "对于“朋友”这个概念，你现在的理解最接近：",
            options: [
                { text: "朋友越多越好，四海之内皆兄弟，多个朋友多条路。", scores: { Worldview: -2, Curiosity: 2 } },
                { text: "朋友在一两个精不在多，只要懂我就行，剩下的都是人脉。", scores: { Worldview: 2, Resilience: 1 } },
                { text: "随缘聚散，不需要刻意维持关系，能陪伴一段路就足够了。", scores: { Worldview: 3, Resilience: 3, Curiosity: -1 } },
                { text: "我已经不需要传统意义上的朋友了，我只和利益或价值共同体打交道。", scores: { Worldview: 3, Resilience: 2, Curiosity: -3 } }
            ]
        },
        {
            id: 4,
            text: "无意间看到十年前自己的照片或写的说说，你的反应是：",
            options: [
                { text: "尴尬到脚趾扣出三室一厅，火速点击永久删除。", scores: { Resilience: -2, Worldview: -1 } },
                { text: "觉得那时候虽然幼稚傻气，但也挺可爱纯真的，会心一笑。", scores: { Worldview: 2, Resilience: 2 } },
                { text: "陷入深深的怀旧和感伤，觉得那才是我回不去的最美好的时光。", scores: { Resilience: -1, Worldview: 1 } },
                { text: "完全没有感觉，甚至觉得照片里的人像是另外一个陌生人。", scores: { Worldview: 3, Curiosity: -2 } }
            ]
        },
        {
            id: 5,
            text: "如果现在立刻给你放一个长假，并且报销所有费用让你去旅行：",
            options: [
                { text: "我要去高空跳伞、去潜水、去那些需要疯狂消耗体力的极限目的地。", scores: { Curiosity: 3, Worldview: -2 } },
                { text: "找个海岛或者山里的顶级度假村，躺在躺椅上什么也不干发呆。", scores: { Resilience: 3, Curiosity: -2 } },
                { text: "去极具历史底蕴的古城，或者充满异域文化的陌生国度深度游。", scores: { Curiosity: 2, Worldview: 2 } },
                { text: "去最繁华和充满年轻人的大都市，购物狂欢每天不重样。", scores: { Curiosity: 1, Worldview: -1 } }
            ]
        },
        {
            id: 6,
            text: "面对突然火遍全网、所有人都在讨论的新梗或新应用：",
            options: [
                { text: "第一时间冲去下载注册、玩弄梗图，绝对不能掉队。", scores: { Curiosity: 3, Worldview: -2 } },
                { text: "觉得莫名其妙，甚至有些反感这些跟风的无聊现象。", scores: { Curiosity: -3, Worldview: 2 } },
                { text: "不主动追赶，但偶然刷到觉得有意思也会稍微看两眼。", scores: { Curiosity: 0, Resilience: 1 } },
                { text: "冷眼旁观，并且试图分析这背后的商业逻辑和传播机制。", scores: { Worldview: 3, Curiosity: 1 } }
            ]
        },
        {
            id: 7,
            text: "你买了一件非常喜欢的新衣服，但出门后两个朋友都说不适合你：",
            options: [
                { text: "极度受挫，马上回家换掉，以后再也不会穿这件了。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "心里有点不爽，但还是强硬地说“我觉得好看就行”，其实暗自纠结。", scores: { Resilience: -1, Worldview: 0 } },
                { text: "笑着问问他们觉得哪里不合适，下次买衣服可以作为参考，但不影响今天心情。", scores: { Resilience: 2, Worldview: 2 } },
                { text: "完全无所谓，依然自信满满地穿着它招摇过市，我才不在乎他们怎么看。", scores: { Worldview: 3, Resilience: 3 } }
            ]
        },
        {
            id: 8,
            text: "在公司开会，大家都对一个明显有漏洞的方案表示赞同：",
            options: [
                { text: "毫不犹豫地当场站出来，极其尖锐地指出所有漏洞。", scores: { Worldview: -2, Curiosity: -1 } },
                { text: "心里极其鄙视，但选择闭嘴随大流，大家怎么说我就怎么做。", scores: { Resilience: 1, Worldview: 1 } },
                { text: "用一种非常委婉和巧妙的方式提出疑问，引导大家自己发现问题。", scores: { Worldview: 3, Resilience: 2 } },
                { text: "完全没听见他们在说什么，脑子里在想中午吃什么。", scores: { Resilience: -2, Curiosity: -3 } }
            ]
        },
        {
            id: 9,
            text: "面对“失败”和“遗憾”，这几年你内心的变化是：",
            options: [
                { text: "依然无法释怀，经常在深夜复盘懊恼，甚至怨天尤人。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "觉得都是人生的必修课，甚至已经习惯了，不会再有太剧烈的情绪起伏。", scores: { Resilience: 3, Worldview: 3 } },
                { text: "虽然有时候还是会痛，但能够迅速转移注意力，明天又是新的一天。", scores: { Resilience: 1, Curiosity: 2 } },
                { text: "化愤怒和遗憾为极其可怕的工作动力，必须在其他地方赢回来。", scores: { Worldview: 1, Resilience: -1 } }
            ]
        },
        {
            id: 10,
            text: "你对于“衰老”的真实感受是：",
            options: [
                { text: "极度恐慌，无法接受容貌的改变，甚至抗拒过生日。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "觉得变老是自然规律，反而在岁月中获得了巨大的内心的平静和自由。", scores: { Worldview: 3, Resilience: 3 } },
                { text: "不太在意年龄，只要我还保持对未知的好奇，我就是永远年轻的。", scores: { Curiosity: 3, Worldview: 1 } },
                { text: "甚至有点盼望老去，那样就不用再拼命工作和面对这些复杂的人际关系了。", scores: { Resilience: 2, Curiosity: -3 } }
            ]
        },
        {
            id: 11,
            text: "如果你在路上偶然撞见以前极其讨厌甚至有过节的人：",
            options: [
                { text: "立刻装作没看见，甚至为了避开他绕很远的路。", scores: { Resilience: -2, Worldview: -1 } },
                { text: "内心的怒火瞬间被重新点燃，死死盯着他恨不得上去骂两句。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "毫无波澜地直视，甚至如果对上眼了还可以极度假面地微笑着点个头。", scores: { Worldview: 3, Resilience: 2 } },
                { text: "觉得极其好笑，怎么当年的恩怨现在看起来像过家家一样幼稚。", scores: { Worldview: 3, Resilience: 3 } }
            ]
        },
        {
            id: 12,
            text: "现阶段如果有人向你画大饼或讲述极其宏大的梦想：",
            options: [
                { text: "很容易被点燃，觉得热血沸腾，立刻想加入干一番大事业。", scores: { Curiosity: 3, Worldview: -3 } },
                { text: "内心冷笑，表面附和，我已经是不见兔子不撒鹰的绝对现实主义者。", scores: { Worldview: 3, Resilience: 2 } },
                { text: "虽然知道多半是画饼，但依然会被其中的浪漫主义色彩稍微打动。", scores: { Curiosity: 2, Worldview: 1 } },
                { text: "觉得吵闹，只想躲得远远的，别来沾边打扰我安静的生活。", scores: { Resilience: 2, Curiosity: -2 } }
            ]
        },
        {
            id: 13,
            text: "周末的深夜，你通常处于什么状态？",
            options: [
                { text: "在各种社交软件里疯狂穿梭，或者和朋友在外面畅饮夜游。", scores: { Curiosity: 3, Resilience: -1 } },
                { text: "已经像一块被抽干的抹布早早睡熟，为了明天的生活蓄力。", scores: { Resilience: 2, Curiosity: -2 } },
                { text: "享受极致孤独的充电时间，安静地看书、听音乐或是发呆。", scores: { Worldview: 3, Resilience: 3 } },
                { text: "被极其巨大的虚无感和焦虑包围，翻来覆去无法入眠。", scores: { Resilience: -3, Worldview: -2 } }
            ]
        },
        {
            id: 14,
            text: "对于那些完全不符合你价值观甚至极度反传统的人和事：",
            options: [
                { text: "觉得他们简直不可理喻，这个世界真是彻底疯了。", scores: { Worldview: -3, Curiosity: -2 } },
                { text: "非常好奇他们的运转逻辑，甚至想去研究一下他们为什么会这样。", scores: { Curiosity: 3, Worldview: 2 } },
                { text: "允许一切发生，存在即合理，只要别影响到我赚钱和生活就行。", scores: { Worldview: 3, Resilience: 2 } },
                { text: "忍不住想要去纠正和说服他们，让他们走上“正轨”。", scores: { Worldview: -2, Resilience: -1 } }
            ]
        },
        {
            id: 15,
            text: "面对人生中那些极其重要但又充满未知的重大岔路口选择：",
            options: [
                { text: "极度恐慌不敢做决定，非要听遍所有人的意见最后才勉强选一个。", scores: { Resilience: -3, Worldview: -2 } },
                { text: "凭借直觉和冲动闭眼选，觉得选哪个都是命，干就完了。", scores: { Curiosity: 3, Worldview: -1 } },
                { text: "极其冷静和枯燥地列出所有风险和回报的比对表格，选数据赢面最大的。", scores: { Worldview: 3, Resilience: 2 } },
                { text: "深知不管选哪条路都会有遗憾，平静地选一条并做好承受一切后果的准备。", scores: { Worldview: 3, Resilience: 3 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        const total = (scores.Curiosity || 0) + (scores.Resilience || 0) + (scores.Worldview || 0);
        if (total >= 25) {
            return 'OLD_SOUL';
        } else if (total >= 10) {
            return 'PRAGMATIST';
        } else if (total >= -5) {
            return 'ADVENTURER';
        } else {
            return 'KID_AT_HEART';
        }
    },

    resultTypes: [
        {
            id: 'KID_AT_HEART',
            title: '永不除名的幼兽 (核龄<20)',
            tagline: '『你在巨大的成人面具下，藏着一颗时刻准备横冲直撞的心脏。』',
            description: '你的心理年龄极其年轻，甚至带有一点未被社会彻底规训的莽撞和易碎感。你的情绪如同夏天的暴雨，来得快去得也快。对你而言，经验是不存在的，所有的南墙你都必须亲自用头去撞破才肯死心。这种未经雕琢的纯真和高敏感性，是你的致命魅力，也是你在这个复杂世界里频繁受伤的根源。',
            tags: ['#极其易碎', '#热血动漫主角', '#永远拒绝成熟的怪胎']
        },
        {
            id: 'ADVENTURER',
            title: '狂热探险家 (核龄22-28)',
            tagline: '『半熟的灵魂最好吃，你正处于对世界欲望最膨胀的锋利年代。』',
            description: '这是大脑皮层最迷人也最危险的年龄段。你已经掌握了部分社会规则，不再像幼兽那样毫无防备，但你依然拒绝被彻底同化。你的好奇心极度旺盛，精力充沛到可怕。你讨厌一眼望到老的生活，极度渴望通过征服未知的挑战来确认自己活着的重量。你是一把正在极速淬火、火星四溅的绝世好刀。',
            tags: ['#锋利半熟', '#欲望扩张期', '#拒绝平庸的亡命徒']
        },
        {
            id: 'PRAGMATIST',
            title: '冷酷精密轴承 (核龄30-45)',
            tagline: '『成年人的世界里没有情绪，只有利益、风险和最优化的解题思路。』',
            description: '你的心理已经发育成为一部极其精密且毫无冗余的机器。你深知任何无谓的情绪宣泄都是在浪费能量。面对问题，你的第一反应不是抱怨或愤怒，而是极速调取防卫机制和解决方案。你早已戒掉了那些轻飘飘的幻想，变成了不见兔子不撒鹰的绝对现实主义者。这种极度的成熟让你坚硬无比，但也让你丧失了品尝纯粹快乐的能力。',
            tags: ['#绝对现实主义', '#情绪静音档', '#坚不可摧的利益计算器']
        },
        {
            id: 'OLD_SOUL',
            title: '深渊老灵魂 (核龄60+)',
            tagline: '『你好像已经在这个地球上活了一万年，没有什么能再惊动你的双眼。』',
            description: '你拥有一颗看透世俗甚至达到“超脱”境界的老灵魂。外界的热搜、狂欢或是别人的嘲弄，在你看来都像小孩子过家家一样幼稚可笑。你允许一切发生，因为你深知所有看似喧嚣的东西都会归于虚无。你获得了巨大的内心平静与自由，但偶尔，这也意味着你对这个鲜活的世界产生了一种极度剥离的“看客”心态。',
            tags: ['#允许一切发生', '#降维打击的通透', '#甚至有点厌世的老僧']
        }
    ]
};
