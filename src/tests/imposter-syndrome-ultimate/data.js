export const testData = {
    id: 'imposter-syndrome-ultimate',
    title: '极致冒充者综合征穿透',
    description: '停下虚伪的谦虚，直视你内心因“我不配”而产生的巨大黑洞。你是否总觉得自己的成功只是偶然的运气，恐惧下一秒就会被所有人残忍地揭穿是个“彻头彻尾的骗子”？',
    ui: {
        primaryColor: '#00ff41',
        bgColorStart: '#001a00',
        bgColorEnd: '#000800'
    },
    dimensions: [
        { id: 'CompetenceDenial', name: '自我能力否定' },
        { id: 'FraudPanic', name: '全天候欺诈恐慌' },
        { id: 'OverworkDefense', name: '毁灭性过劳防卫' }
    ],
    questions: [
        {
            id: 1,
            text: "当你意外获得了一个重要奖项或重大项目的负责权时，你的第一反应是：",
            options: [
                { text: "非常惊恐。“完了，他们很快就会发现我根本无法胜任，我要搞砸一切了”。", scores: { FraudPanic: 3 } },
                { text: "觉得可笑，“这也太扯了，我只是运气好碰巧撞上的”。", scores: { CompetenceDenial: 3 } },
                { text: "瞬间开始疯狂地加班做准备调查，生怕被别人问住露馅。", scores: { OverworkDefense: 3 } },
                { text: "虽然觉得有压力，但心底里还是觉得自己实至名归。", scores: { CompetenceDenial: -2 } }
            ]
        },
        {
            id: 2,
            text: "每次完成一个大项目后受到极其隆重的公开表扬，你内心是怎样的挣扎？",
            options: [
                { text: "强颜欢笑的背后，害怕大家对我的期望拔高导致下一次极其失望。", scores: { FraudPanic: 3 } },
                { text: "我只是凑巧把一堆破烂拼接在了一起，别人真的一定也能做到。", scores: { CompetenceDenial: 3 } },
                { text: "别人在庆祝，我已经开始恐惧下一个项目期限，不敢有丝毫懈怠。", scores: { OverworkDefense: 3 } },
                { text: "理所应当享受赞誉，毕竟我付出了极大的努力。", scores: { CompetenceDenial: -2 } }
            ]
        },
        {
            id: 3,
            text: "如果在跨部门会议上被领导点名提一个你没准备的大问题，你会：",
            options: [
                { text: "感觉天塌了。这绝对是我假面具被当众彻底撕破的瞬间。", scores: { FraudPanic: 3 } },
                { text: "极度紧张地敷衍，然后疯狂熬夜用报告和数据来弥补这个瑕疵。", scores: { OverworkDefense: 3 } },
                { text: "觉得我本身就是个大草包，被问倒本来就是极其正常的事。", scores: { CompetenceDenial: 3 } },
                { text: "大大方方承认不知道，觉得这对任何人都是很正常的交流。", scores: { FraudPanic: -2 } }
            ]
        },
        {
            id: 4,
            text: "你的简历上写着的那些亮眼的技能和成就，你大多数时候觉得：",
            options: [
                { text: "完全是因为各种巧合、前任打下的基础瞎猫碰到死耗子。", scores: { CompetenceDenial: 3 } },
                { text: "那只能证明我是个包装高手，总有一天会被彻底揭穿。", scores: { FraudPanic: 3 } },
                { text: "这都是我熬夜掉头发用生命一点点极其勉强维持住的表象。", scores: { OverworkDefense: 3 } },
                { text: "那都是我的战勋，我非常为之骄傲。", scores: { CompetenceDenial: -2 } }
            ]
        },
        {
            id: 5,
            text: "当别人极其夸张地称赞你“真的是个天才”时，你最大的内心戏是：",
            options: [
                { text: "“求求你别看了，再看我就要装不下去了。”", scores: { FraudPanic: 3 } },
                { text: "“他们一定是瞎了，或者标准已经低到了离谱的地步。”", scores: { CompetenceDenial: 3 } },
                { text: "为了配得上这句话，我等下还要再逼自己去多学两个框架。", scores: { OverworkDefense: 3 } },
                { text: "微笑着想“谢谢你的认可，确实我在这方面很有天赋”。", scores: { FraudPanic: -2 } }
            ]
        },
        {
            id: 6,
            text: "夜深人静想到未来职业发展时，你的主要感受是：",
            options: [
                { text: "我必须不断疯狂爬升和榨干自己，只有足够忙才不会掉下去被发现。", scores: { OverworkDefense: 3 } },
                { text: "我迟早会被大家识破极其平庸的真面目，然后被踢出去。", scores: { FraudPanic: 3 } },
                { text: "我不觉得我有什么能拿得出手的核心竞争力，混日子罢了。", scores: { CompetenceDenial: 3 } },
                { text: "期待未来的无数种挑战和机遇。", scores: { OverworkDefense: -2 } }
            ]
        },
        {
            id: 7,
            text: "遇到完全不会做并且超出能力极大的任务时，你的第一反应：",
            options: [
                { text: "“终于要暴露我极度无能的事实了，世界末日来了。”", scores: { FraudPanic: 3 } },
                { text: "绝不求援。自己死磕熬个几天几夜强行凑出一个勉强能看的东西。", scores: { OverworkDefense: 3 } },
                { text: "“看吧，我就说我真的什么都不行。”", scores: { CompetenceDenial: 3 } },
                { text: "向领导反馈超出能力边界，坦然寻求帮助。", scores: { OverworkDefense: -2 } }
            ]
        },
        {
            id: 8,
            text: "带新人的时候，如果他们说你非常厉害：",
            options: [
                { text: "极度恐慌。“等他们成长起来，就一定会把我当成骗子。”", scores: { FraudPanic: 3 } },
                { text: "把所有闲暇时间都拿来给他们做培训，绝对不能让他们下面挑出一点错。", scores: { OverworkDefense: 3 } },
                { text: "感到非常心虚。我那点三脚猫功夫有什么可以叫做厉害的？", scores: { CompetenceDenial: 3 } },
                { text: "享受为人师表的成就感。", scores: { CompetenceDenial: -2 } }
            ]
        },
        {
            id: 9,
            text: "对于“经常适度摸鱼”这一职场理论：",
            options: [
                { text: "我从来不敢摸鱼。摸鱼就会产生巨大的罪恶感。", scores: { OverworkDefense: 3 } },
                { text: "别人摸鱼是因为有实力。我如果摸鱼就会马上被看穿实力不行。", scores: { FraudPanic: 3 } },
                { text: "摸什么鱼，我本身就没有为公司或集体创造过什么真正的效益。", scores: { CompetenceDenial: 3 } },
                { text: "正常且合理的工作节奏调剂。", scores: { OverworkDefense: -2 } }
            ]
        },
        {
            id: 10,
            text: "你上一次加薪升职的真实感受是：",
            options: [
                { text: "我的运气真的太好了，仅此而已。", scores: { CompetenceDenial: 3 } },
                { text: "拿人钱财必须百倍报答，绝对不能让他们发现被骗了。", scores: { OverworkDefense: 3, FraudPanic: 1 } },
                { text: "第一反应是他们是不是发错邮件了和通知错人了。", scores: { FraudPanic: 3 } },
                { text: "我觉得这是对我努力和能力的正常且应该的反馈。", scores: { FraudPanic: -2, CompetenceDenial: -2 } }
            ]
        },
        {
            id: 11,
            text: "同事升职加薪比你快了：",
            options: [
                { text: "感到巨大的解脱。我这个没有用的废物终于原形毕露了。", scores: { CompetenceDenial: 3 } },
                { text: "其实我不在乎别人升职，只是害怕这意味着我的骗局更容易被识破了。", scores: { FraudPanic: 3 } },
                { text: "暗下决心必须再加班加点，我不能认输更要拿命拼。", scores: { OverworkDefense: 3 } },
                { text: "能够客观认可他的优秀，并继续自己努力。", scores: { OverworkDefense: -2 } }
            ]
        },
        {
            id: 12,
            text: "你通常在什么时候感到最不安？",
            options: [
                { text: "在被当面并且非常正式地表扬的时候。", scores: { FraudPanic: 3 } },
                { text: "在闲下来没有紧急任务需要我拼尽全力去做的时候。", scores: { OverworkDefense: 3 } },
                { text: "在读各种优秀人物的传记时。", scores: { CompetenceDenial: 3 } },
                { text: "其实没什么太多不安的。", scores: { FraudPanic: -2 } }
            ]
        },
        {
            id: 13,
            text: "你最害怕被问到关于自己的什么问题？",
            options: [
                { text: "“你是怎么想到这个巧妙的方案的？”", scores: { CompetenceDenial: 3 } },
                { text: "“你能说说你最自豪的成长经历吗？”", scores: { FraudPanic: 3 } },
                { text: "“你周末和年假一般都在干什么呢？”", scores: { OverworkDefense: 3 } },
                { text: "没什么特别害怕回答的问题。", scores: { FraudPanic: -2, CompetenceDenial: -2 } }
            ]
        },
        {
            id: 14,
            text: "你曾经为了不暴露自己“不行”做过最极端的事是：",
            options: [
                { text: "接连熬夜好几天，只为掩盖一点小错。", scores: { OverworkDefense: 3 } },
                { text: "主动推掉一个非常有利晋升的绝佳机会，因为怕砸锅。", scores: { FraudPanic: 3 } },
                { text: "从来不敢发表任何对立见解，永远跟风随大流。", scores: { CompetenceDenial: 3 } },
                { text: "基本没有，我总是坦然接受挑战。", scores: { OverworkDefense: -2 } }
            ]
        },
        {
            id: 15,
            text: "这个测试的结局可能将会得出一个结论：",
            options: [
                { text: "就算这只是个小测试，也会证明我确实没什么真才实学。", scores: { CompetenceDenial: 3 } },
                { text: "害怕它会说出我最大的软肋“我也是个骗子”。", scores: { FraudPanic: 3 } },
                { text: "那对我没有任何帮助，我还得继续加班写代码才能睡着。", scores: { OverworkDefense: 3 } },
                { text: "好奇能得出什么有用的结果。", scores: { FraudPanic: -2, CompetenceDenial: -2, OverworkDefense: -2 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        let highest = 'FraudPanic';
        let max = -999;
        for (const [k, v] of Object.entries(scores)) {
            if (v > max) { max = v; highest = k; }
        }
        if (scores.FraudPanic < 0 && scores.CompetenceDenial < 0 && scores.OverworkDefense < 0) {
            return 'THE_HEALTHY_ACHIEVER'
        }
        return highest;
    },

    resultTypes: [
        {
            id: 'FraudPanic',
            title: '深渊假面·绝对恐慌症',
            tagline: '『如果扒开我优秀的外表，下面只是一团时刻在这恐惧的虚空。』',
            description: '你像一个意外混入高级宴会的窃贼。你把所有时间都花在伪装上，害怕大家看穿你根本不配呆在这里。你无法接受别人的夸奖，认为那都是大家被你骗了而已。',
            tags: ['#假性完美者', '#随时可能碎裂', '#过度内耗']
        },
        {
            id: 'CompetenceDenial',
            title: '虚无草包·零度自信者',
            tagline: '『把我的成功都看作是偶然，这是对自己最大的轻蔑。』',
            description: '你完全抹杀了自我价值，甚至连自己是靠实力获得这一切的真相都全盘否定。你把所有的成功归结为运气，甚至深信自己连偶尔一两次的好运都配不上拥有。',
            tags: ['#终极自我否定', '#无限看低自己', '#内心自毁倾向']
        },
        {
            id: 'OverworkDefense',
            title: '燃命狂徒·过劳防卫墙',
            tagline: '『唯有停不下来的工作，能让我短暂忘记自己害怕露馅的恐惧。』',
            description: '你用超负荷的高压工作作为掩体，生怕一旦停下来就会被看穿你的真实能力底线。你试图用无尽的努力来填补内心的不配得感，却在疯狂的内卷中透支自己的生命力。',
            tags: ['#焦虑驱动加班', '#掩饰性连轴转', '#生命消耗倒计时']
        },
        {
            id: 'THE_HEALTHY_ACHIEVER',
            title: '清醒掌控者·真实之影',
            tagline: '『我知道自己的边界在哪，也明白我凭借实力赢得了现在的掌声。』',
            description: '罕见的清醒者。你能够客观地认知并接纳自己的真实能力水平。没有那些莫名的自我否定与不安，你稳稳当当地站在属于自己的位置上，享受着因为努力而得来的所有嘉奖。',
            tags: ['#安全边界', '#自信客观', '#拒绝精神内耗']
        }
    ]
};
