export const testData = {
    id: 'burnout-ultimate',
    title: '深度职业倦怠濒死度透析',
    description: '当心跳只为了打卡而跳动，你的灵魂还剩下几克？无情剖析你在长期剥削中的枯竭临界点。看看你究竟是只需睡一觉的累，还是内心早已成为一滩灰烬。',
    ui: {
        primaryColor: '#7a7a7a',
        bgColorStart: '#2c2e33',
        bgColorEnd: '#131417'
    },
    dimensions: [
        { id: 'EmotionalExhaustion', name: '极度情绪耗竭' },
        { id: 'Depersonalization', name: '冷面去人性化' },
        { id: 'LowPersonalAccomplishment', name: '冰点低成就感' }
    ],
    questions: [
        {
            id: 1,
            text: "周日晚上临睡前，想到明天早上要去上班，你脑子里浮现的第一个真实的生理反应是：",
            options: [
                { text: "完全不想睡，靠极其疯狂地刷手机来拖延明天到来的每一秒。", scores: { EmotionalExhaustion: 3 } },
                { text: "胃部极度下沉甚至感到恶心作呕，犹如要上刑场。", scores: { EmotionalExhaustion: 3, Depersonalization: 1 } },
                { text: "叹了口气极其认命，像一台即将重启的破旧机器，没有任何情绪。", scores: { Depersonalization: 3 } },
                { text: "完全没感觉。早已经习惯了这种死循环，连痛苦都省了。", scores: { LowPersonalAccomplishment: 3 } }
            ]
        },
        {
            id: 2,
            text: "早高峰地铁极度拥挤，旁边有人把咖啡洒在了你的新鞋上：",
            options: [
                { text: "极度暴怒！瞬间想狠狠骂他，情绪濒临崩溃失控。", scores: { EmotionalExhaustion: 3 } },
                { text: "木然地看着肮脏的污渍，甚至连生气的力气都没有了。", scores: { EmotionalExhaustion: 3, Depersonalization: 2 } },
                { text: "冷冰冰地极速要求赔偿，哪怕对方不断道歉也不带一丝情感。", scores: { Depersonalization: 3 } },
                { text: "感到一种滑稽。觉得老天就是专门要针对我这种倒霉鬼。", scores: { LowPersonalAccomplishment: 3 } }
            ]
        },
        {
            id: 3,
            text: "如果老板突然在下班前五分钟交给你一个“极其紧急”的大任务：",
            options: [
                { text: "直接崩溃，想马上躲进厕所里大哭一场。", scores: { EmotionalExhaustion: 3 } },
                { text: "冷笑着接下，心里暗骂但动作像一具死肉机器般敲击键盘。", scores: { Depersonalization: 3 } },
                { text: "满脑子都是“我不行，我绝对做不好，又要搞砸了”。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "感到一种病态的亢奋，用疯狂的透支来麻痹自我。", scores: { EmotionalExhaustion: 2, Depersonalization: 1 } }
            ]
        },
        {
            id: 4,
            text: "部门年度表彰大会上，看到同事们获得极大奖项和掌声：",
            options: [
                { text: "感到一种强烈的酸楚和委屈，明明我也极其拼命了。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "冰冷地看着他们表演，觉得这不过是老板画的饼，关我屁事。", scores: { Depersonalization: 3 } },
                { text: "连抬手鼓掌的力气都没有，只想闭着眼睛睡觉。", scores: { EmotionalExhaustion: 3 } },
                { text: "深深怀疑自己的职业生涯是不是一场彻头彻尾的笑话。", scores: { LowPersonalAccomplishment: 3, EmotionalExhaustion: 1 } }
            ]
        },
        {
            id: 5,
            text: "曾经让你充满热情的兴趣爱好（比如打游戏、画画），现在对你来说：",
            options: [
                { text: "连打开的力气都没有，只会瘫在沙发上无脑刷短视频。", scores: { EmotionalExhaustion: 3 } },
                { text: "虽然还在玩，但只是机械地操作，完全体会不到过去的纯粹快乐。", scores: { Depersonalization: 3 } },
                { text: "感到极深的自责，觉得自己连爱好都无法坚持，我真是个废物。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "偶尔能靠它短暂逃避一下，但结束带来的空虚感反而让人更绝望。", scores: { EmotionalExhaustion: 2 } }
            ]
        },
        {
            id: 6,
            text: "下班后的微信或者工作群消息提示音响起：",
            options: [
                { text: "犹如惊弓之鸟，心脏立刻狂跳，甚至控制不住手抖。", scores: { EmotionalExhaustion: 3 } },
                { text: "彻底无视。从下班那一刻起，对于工作我早就已经“死”了。", scores: { Depersonalization: 3 } },
                { text: "深深叹一口气，觉得自己像个永远还不清债的奴隶。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "第一反应是极度恐慌：“我是不是又做错什么了？”", scores: { LowPersonalAccomplishment: 2, EmotionalExhaustion: 1 } }
            ]
        },
        {
            id: 7,
            text: "当有人真心夸奖你的工作产出时：",
            options: [
                { text: "内心毫无波澜，甚至觉得他们是在讽刺我也只是虚伪的客套。", scores: { LowPersonalAccomplishment: 3, Depersonalization: 1 } },
                { text: "笑着说谢谢，暗地里却觉得这工作本身毫无意义，夸赞了又有何用。", scores: { Depersonalization: 3 } },
                { text: "惊恐。因为这意味着下一次的期待值和要求会变得更高。", scores: { EmotionalExhaustion: 3 } },
                { text: "觉得自己根本不配。只是运气好或者我侥幸蒙混过关罢了。", scores: { LowPersonalAccomplishment: 3 } }
            ]
        },
        {
            id: 8,
            text: "连轴转加了两个星期班，项目终于顺利上线，你现在的感觉是：",
            options: [
                { text: "没有任何成就感，只想迅速瘫倒，睡个昏天黑地。", scores: { EmotionalExhaustion: 3 } },
                { text: "毫无心内涟漪，犹如机器完成指令，转入低耗待机状态。", scores: { Depersonalization: 3 } },
                { text: "悲哀地想：这就是我耗尽生命换来的一堆代码垃圾？", scores: { LowPersonalAccomplishment: 3 } },
                { text: "甚至害怕空闲下来。因为一停下来就完全不知道自己活着的意义。", scores: { LowPersonalAccomplishment: 3, Depersonalization: 1 } }
            ]
        },
        {
            id: 9,
            text: "必须去参加极其无聊且必须强颜欢笑的团建活动时：",
            options: [
                { text: "找个偏僻的角落全躲起来，当一个透明隐形人。", scores: { Depersonalization: 3 } },
                { text: "全程带着完美的社交面具，内心却在疯狂尖叫想逃离。", scores: { EmotionalExhaustion: 3 } },
                { text: "看着大家谈笑风生，深深觉得我自己是一个彻头彻尾的异类。", scores: { LowPersonalAccomplishment: 3, Depersonalization: 1 } },
                { text: "趁机溜角落处理工作，因为觉得如果不工作自己就毫无价值。", scores: { LowPersonalAccomplishment: 3 } }
            ]
        },
        {
            id: 10,
            text: "每周早上的例行周会，你大脑的常态是：",
            options: [
                { text: "一片空白的白噪音。其他人的声音都如同遥远的外星语。", scores: { Depersonalization: 3, EmotionalExhaustion: 1 } },
                { text: "烦躁至死。觉得全是在讲没有半点用处的废话画大饼。", scores: { EmotionalExhaustion: 3 } },
                { text: "极度惊恐不安，生怕长官会点名提问到自己。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "麻木如火柴人，全程无感只期待会议尽早结束。", scores: { Depersonalization: 3 } }
            ]
        },
        {
            id: 11,
            text: "回顾你最近半年的所有工作成果：",
            options: [
                { text: "我只是在制造没有灵魂的电子垃圾。对社会毫无正面作用可言。", scores: { Depersonalization: 3 } },
                { text: "我到底在这里做了什么？感觉只是被时间无常地裹挟着走。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "我觉得我已经一点曾经引以为傲的创造力都没有了。", scores: { EmotionalExhaustion: 3 } },
                { text: "一切只不过是为了混口饭吃活着下去而已，别谈什么成果。", scores: { Depersonalization: 3, LowPersonalAccomplishment: 1 } }
            ]
        },
        {
            id: 12,
            text: "关于“裸辞”这件事，你最真实的内心想法是：",
            options: [
                { text: "每天都在幻想。这是撑我活下去的唯一盼头。", scores: { EmotionalExhaustion: 3 } },
                { text: "完全不敢想。我早已经被职场彻底废掉并驯化了。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "去哪里都一样，无非是换个地方给别人当机器。", scores: { Depersonalization: 3 } },
                { text: "连做决断的力气都没有，甚至光是“递辞呈”这个念头就让我感到巨大的疲劳。", scores: { EmotionalExhaustion: 3, Depersonalization: 1 } }
            ]
        },
        {
            id: 13,
            text: "周末原本打算出去放松一下，但事实往往是：",
            options: [
                { text: "由于极度疲惫，在家里昏睡了两天根本出不了门。", scores: { EmotionalExhaustion: 3 } },
                { text: "虽然出去了，但是觉得一切兴味索然，再好玩的项目也没感觉。", scores: { Depersonalization: 3 } },
                { text: "一直在为没有提升自己而内疚，在焦虑与摆烂中耗费时光。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "整个周末都在为即将到来的周一工作而极度焦虑痛苦。", scores: { EmotionalExhaustion: 3 } }
            ]
        },
        {
            id: 14,
            text: "你对未来3年的职业规划是：",
            options: [
                { text: "能活着不崩溃出局就行，哪里敢谈得起什么规划。", scores: { EmotionalExhaustion: 3 } },
                { text: "尽量达到不用再被恶心的人指派恶心活的独立清净地步。", scores: { Depersonalization: 2 } },
                { text: "我觉得我快要被社会彻底边缘化和淘汰了，没人会需要我了。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "像机器一样重复现状直到报废的一天为止。", scores: { Depersonalization: 3, LowPersonalAccomplishment: 1 } }
            ]
        },
        {
            id: 15,
            text: "这场关于倦怠的灵魂拷问即将结束，你现在的感受是：",
            options: [
                { text: "更加深切地感受到了自己的可悲与深深的疲倦感。", scores: { EmotionalExhaustion: 3 } },
                { text: "内心依然毫无波澜，这甚至感觉也像是某项工作任务的一种延伸。", scores: { Depersonalization: 3 } },
                { text: "觉得我甚至表现得连这些题目里描述的最糟糕情况都不如。", scores: { LowPersonalAccomplishment: 3 } },
                { text: "只想着快点结束这一切，好让我回到自己黑暗安静的壳里去。", scores: { EmotionalExhaustion: 3 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        if (scores.EmotionalExhaustion >= 18) {
            return 'BURNING_ASH';
        } else if (scores.Depersonalization >= 18) {
            return 'FROZEN_MACHINE';
        } else if (scores.LowPersonalAccomplishment >= 18) {
            return 'ZERO_VALUE_PREDATOR';
        } else {
            return 'EXHAUSTED_SOUL';
        }
    },

    resultTypes: [
        {
            id: 'BURNING_ASH',
            title: '极昼燃烬者·灰化骨核',
            tagline: '『在无穷无尽的工作剥削中，你连最后一声惨叫的电量都耗尽了。』',
            description: '极度危险的断电边缘！你由于过度透支，多巴胺反馈回路已被严重破坏。你甚至连愤怒和抑郁的力气都没有，只剩下一具彻底干涸的空壳在机械运转。',
            tags: ['#生理性厌恶', '#多巴胺干涸', '#亟需长假休眠']
        },
        {
            id: 'FROZEN_MACHINE',
            title: '冰封人偶·无机质组件',
            tagline: '『不再受到任何痛苦代价，因为我彻底绝缘了所有温度。』',
            description: '你练成了职场终极的“防弹衣”，代价是抽离了所有的灵魂和感性。你将自己异化为莫得感情的工作机器。外界的刺痛无法伤害你，但你也丧失了感知美好的机能。',
            tags: ['#冰冷防御', '#情感割裂', '#高级异化']
        },
        {
            id: 'ZERO_VALUE_PREDATOR',
            title: '虚无黑洞·零度价值感',
            tagline: '『你不仅觉得一切皆徒劳，甚至觉得自己是一颗微不足道的尘埃。』',
            description: '最深的绝望不是死亡，而是觉得自己一无是处。有毒的工作环境将你的自我认知榨干粉碎。请记住，你现在的评价体系是严重扭曲的，这不是你真实的价值！',
            tags: ['#自我否定', '#价值粉碎', '#亟待重建认知']
        },
        {
            id: 'EXHAUSTED_SOUL',
            title: '微光幽灵·疲惫灵魂',
            tagline: '『虽然机器已经过载，但在灵魂深处，依然还有微弱的求救信号。』',
            description: '你正处于极度疲劳但尚未迎来心理全面死亡的临界阶段。潜意识仍有一丝不甘正在挣扎。你急需从这个压榨的齿轮中跳出，给自己一个长时间脱离环境的修复期。',
            tags: ['#警戒黄灯', '#渴望逃离', '#亟待充电']
        }
    ]
};
