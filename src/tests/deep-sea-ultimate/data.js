export const testData = {
    id: 'deep-sea-ultimate',
    title: '深渊物种心理侧写 (终极完整版)',
    description: '潜入意识的马里亚纳海沟，直面你的掠夺性与孤独感。基于进化心理学与黑暗人格模型，强行剥离你的社会化伪装。',
    ui: {
        primaryColor: '#00D1FF',
        bgColorStart: '#1A2F4C',
        bgColorEnd: '#000000'
    },
    dimensions: [
        { id: 'Predation', name: '社交掠夺性' },
        { id: 'Coldness', name: '危机冷酷度' },
        { id: 'Isolation', name: '深渊耐受力' }
    ],
    questions: [
        {
            id: 1,
            text: "你的潜水舱彻底失效，你正独自下坠入几千米深的无光层，周围死一般的寂静。此时你的第一感官错觉会是：",
            options: [
                { text: "听到水压挤迫金属舱壁那令人牙酸的碎裂声，我觉得自己随时会被碾成肉泥。", scores: { Isolation: -2, Coldness: 0, Predation: 1 } },
                { text: "看到黑暗中似乎有极其巨大且畸形的生物在绕着我游动，我成了猎物。", scores: { Isolation: -1, Coldness: -1, Predation: -1 } },
                { text: "竟然觉得一种奇异的安宁。脱离了陆地那些虚伪嘈杂的人群，这黑暗甚至像母亲的子宫。", scores: { Isolation: 3, Coldness: 2, Predation: -1 } },
                { text: "大脑极度亢奋，在疯狂计算这里的压强、氧气剩余量，以及我是不是将创造人类深潜纪录。", scores: { Isolation: 1, Coldness: 2, Predation: 2 } }
            ]
        },
        {
            id: 2,
            text: "黑暗中，你发现了一群发着微弱荧光的小鱼跟随在你身边。你认为它们为什么跟着你？",
            options: [
                { text: "在这残酷的深海，它们把我当成了更大的发光体来寻求庇护，我们算是共生。", scores: { Isolation: -2, Coldness: -1, Predation: 0 } },
                { text: "我只是它们路过的一个掩体，随时如果有其他光源或者威胁，它们会立刻四散奔逃抛弃我。", scores: { Isolation: 1, Coldness: 2, Predation: 1 } },
                { text: "它们在等我死掉，好啃食我的残骸。", scores: { Isolation: 2, Coldness: 3, Predation: 2 } },
                { text: "我不在乎它们想什么。如果有必要，我刚好可以用它们当做诱饵去捕猎更大的东西。", scores: { Isolation: 1, Coldness: 2, Predation: 3 } }
            ]
        },
        {
            id: 3,
            text: "在深海最恶劣的热泉喷口，这里有着致命的剧毒硫化物，但也是唯一温暖和食物富集的地方。你会：",
            options: [
                { text: "控制自己绝不靠近。虽然挨饿很痛苦，但我更怕因为一时的贪婪而横死在毒海里。", scores: { Isolation: -1, Coldness: 1, Predation: -2 } },
                { text: "先躲在远处的安全水域，观察其他生物是怎么进去抢食物并且活下来的。", scores: { Isolation: 1, Coldness: 2, Predation: 0 } },
                { text: "用极快的速度冲进去抢到最大的一块肉，然后立刻遁入黑暗，赌一把运气。", scores: { Isolation: 0, Coldness: 1, Predation: 2 } },
                { text: "霸占热泉喷口的唯一安全通道，把其他试图来抢夺资源的弱小生物全部驱逐或者吃掉。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } }
            ]
        },
        {
            id: 4,
            text: "你遇到了一只体型比你庞大百倍的顶级掠食者正在巡游，但它显然还没有注意到你。此时：",
            options: [
                { text: "将自己彻底埋进海底的淤泥里，停止所有心跳和呼吸的动静，直到它完全离开。", scores: { Isolation: 2, Coldness: 0, Predation: -2 } },
                { text: "利用自己体型小的速度优势，迅速钻进最复杂的岩石缝隙里，并记下它的活动路线。", scores: { Isolation: 1, Coldness: 2, Predation: 0 } },
                { text: "感到一种强烈的敬畏甚至嫉妒。幻想自己如果有一天能变得如此强大，在这个海域将无人敢惹。", scores: { Isolation: -1, Coldness: 2, Predation: 2 } },
                { text: "悄悄跟在它后面。因为它的体型意味着它刚捕猎完或者会留下丰富的碎屑残渣，我可以跟在大哥后面吃白食。", scores: { Isolation: 0, Coldness: 2, Predation: 3 } }
            ]
        },
        {
            id: 5,
            text: "（隐喻你的职场哲学）在这个连光线都无法穿透的世界里，“眼睛”退化了，你用什么感知同类？",
            options: [
                { text: "通过感受周围水流的微弱波动（敏锐感受他人的情绪和环境的紧张气氛）。", scores: { Isolation: -1, Coldness: -1, Predation: 0 } },
                { text: "我自身散发出一股独特的化学信息素（通过展示自身的极其硬核且排他的能力/资源）。", scores: { Isolation: 2, Coldness: 1, Predation: 2 } },
                { text: "我进化出了能探查心脏跳动的电磁感应（直接探测对方的底牌、软肋和真实的野心）。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } },
                { text: "依然努力散发微弱的光（尽管微弱，依然试图维持自身的一点准则或吸引同频的人）。", scores: { Isolation: -2, Coldness: -2, Predation: -1 } }
            ]
        },
        {
            id: 6,
            text: "如果被不可抵抗的天敌咬住了身体的一半，唯一的生机是……",
            options: [
                { text: "瞬间自爆或释放出极其恶臭致命的毒液，就算我死，我也要让你被毒死或脱掉一层皮。", scores: { Isolation: 1, Coldness: 3, Predation: 2 } },
                { text: "极度理智地立刻自断半个身体。虽然这会让我变得残疾丑陋并在痛苦中苟活几十年，但活着就行。", scores: { Isolation: 3, Coldness: 3, Predation: 0 } },
                { text: "在绝痛中爆发出平生未有的恐怖力量，进行最后一次疯狂而野蛮的反咬厮杀。", scores: { Isolation: 0, Coldness: 2, Predation: 3 } },
                { text: "彻底放弃挣扎，陷入麻木的瘫痪。这深黑的冷酷海域，也是时候该谢幕了。", scores: { Isolation: -2, Coldness: -2, Predation: -2 } }
            ]
        },
        {
            id: 7,
            text: "在漫长的深海游荡中，你找到了一具巨大的鲸落（鲸鱼尸体）。你会：",
            options: [
                { text: "这是天赐的狂欢。我会呼朋引伴，或者默许周围的同类一起来分食这巨大的馈赠。", scores: { Isolation: -3, Coldness: -2, Predation: -1 } },
                { text: "占据这个资源的边缘核心区，只挑选里面最美味、最有营养的部分进食，剩下的不管。", scores: { Isolation: 1, Coldness: 1, Predation: 1 } },
                { text: "极其贪婪地独占这片温床，并布下陷阱毒杀所有敢靠近的其他生物。", scores: { Isolation: 2, Coldness: 3, Predation: 3 } },
                { text: "吃饱一顿后立刻离开。长时间留在这里不仅会退化，还会成为别人的靶子。", scores: { Isolation: 3, Coldness: 2, Predation: 0 } }
            ]
        },
        {
            id: 8,
            text: "当你需要诱捕你的猎物（或者搞定一个艰难的客户/对手）时，你最拿手的战术是：",
            options: [
                { text: "把自己伪装成一块毫无生机的岩石或者海底淤泥，等对方完全没有防备地游过嘴边，一口吞下。", scores: { Isolation: 2, Coldness: 2, Predation: 2 } },
                { text: "自己的头顶进化出一个散发着美丽迷人光芒的小灯笼，利用对方的好奇心和趋光性引诱它自投罗网。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } },
                { text: "跟它长途消耗。我如附骨之蛆般永远跟着它甚至寄生在它身上，一点点吸干它。", scores: { Isolation: 3, Coldness: 3, Predation: 2 } },
                { text: "极度强横的暴力碾压。只要我牙齿够锋利，我不需要任何阴谋诡计也能直接撕裂它。", scores: { Isolation: -1, Coldness: 1, Predation: 3 } }
            ]
        },
        {
            id: 9,
            text: "在彻底的黑暗中游荡了五年，远方突然传来一声同类特有的求偶/呼唤声。",
            options: [
                { text: "极其兴奋，甚至喜极而泣。不顾一切地燃烧所有能量朝着声音游过去，我太渴望有伴了。", scores: { Isolation: -3, Coldness: -2, Predation: -1 } },
                { text: "小心翼翼地隐藏靠近。这可能根本不是同组，而是专门模仿我们声音的高级掠食者设下的夺命陷阱。", scores: { Isolation: 2, Coldness: 2, Predation: 0 } },
                { text: "觉得非常麻烦。多一个同类只会多一份资源竞争，不理会。", scores: { Isolation: 3, Coldness: 1, Predation: 0 } },
                { text: "顺着声音过去，是因为那个地方有同类就证明可能有丰富的渔场资源，去抢地盘。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } }
            ]
        },
        {
            id: 10,
            text: "某些深海鮟鱇鱼在交配时，雄鱼失去独立器官，最终成为雌鱼身上的寄生突起。你对此的感受是：",
            options: [
                { text: "极度的恶心与恐惧。不论为了什么，失去自我独立性和被彻底吞噬都是无法接受的。", scores: { Isolation: 3, Coldness: 1, Predation: 0 } },
                { text: "评价这种机制非常现实且高效。用自身的部分器官换取绝对稳定的依附，是聪明的投资。", scores: { Isolation: 1, Coldness: 3, Predation: -1 } },
                { text: "感到一种令人毛骨悚然的极致浪漫。如果不分你我的至死交融是爱的代价，似乎有一种宿命般的诱惑。", scores: { Isolation: -2, Coldness: -2, Predation: 0 } },
                { text: "换个角度想，这只雌鱼剥夺了另一只生命的独立性，将它化为己用，这真的是绝对强悍的霸权。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } }
            ]
        },
        {
            id: 11,
            text: "你发现了一只刚刚因为受伤而落单的、极其罕见的绚丽深海发光水母。它快死了。",
            options: [
                { text: "趁着它极其微弱，立刻把它吃掉，这种罕见的营养也许能让我也获得发光能力。", scores: { Isolation: 0, Coldness: 3, Predation: 3 } },
                { text: "只是静静地停留在它旁边，看着它美丽的光芒在一分钟内渐渐熄灭，然后冷漠无感地游走。", scores: { Isolation: 3, Coldness: 2, Predation: 0 } },
                { text: "感到极度的惋惜，甚至想要保护它一会儿不被其他粗鄙鱼群啃食。", scores: { Isolation: -2, Coldness: -3, Predation: -2 } },
                { text: "冷酷地计算有毒陷阱。确认无事后立刻剥下它的发光体，披在自己身上做伪装武器。", scores: { Isolation: 2, Coldness: 3, Predation: 3 } }
            ]
        },
        {
            id: 12,
            text: "这个冰冷的一万米海床下，如果有统治系统，你希望它是：",
            options: [
                { text: "绝对的丛林法则。大鱼吃小鱼，实力决定阶层，极其残酷但极其公平。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } },
                { text: "所有深海生物达成某种巨型感应网络，没有首领，大家互相作为眼线共生防卫。", scores: { Isolation: -2, Coldness: 0, Predation: -1 } },
                { text: "不需要社会架构。鱼与鱼之间一辈子都碰不上面，圈地为王老死不相往来。", scores: { Isolation: 3, Coldness: 2, Predation: 0 } },
                { text: "由我建立极少数顶级掠食者的寡头议会，划分海域资源，不交保护费的底层全吃掉。", scores: { Isolation: 0, Coldness: 3, Predation: 3 } }
            ]
        },
        {
            id: 13,
            text: "在深渊里游动时，你的“内耗”或者痛苦通常源于：",
            options: [
                { text: "害怕无穷黑暗的重压，以及不知道什么时候会有个怪物窜出来结束一切的紧绷感。", scores: { Isolation: -2, Coldness: 0, Predation: -1 } },
                { text: "即便我已经吞吃了足够多站在顶端，内心空洞依然无法像那个黑洞一样被填满。", scores: { Isolation: 2, Coldness: 2, Predation: 3 } },
                { text: "当年犯的一个微小错误导致苟活至此，极度的无聊和悔恨吞噬着我。", scores: { Isolation: 3, Coldness: 1, Predation: 0 } },
                { text: "我没有内耗。情绪早就饿死了，满脑子只有下一顿去哪找最大的肉块。", scores: { Isolation: 1, Coldness: 3, Predation: 2 } }
            ]
        },
        {
            id: 14,
            text: "如果你被迫与一只同量级的掠食者困在一个狭小的珊瑚洞穴里，只有一方能活着出去：",
            options: [
                { text: "毫不犹豫第一秒就下死口咬它的咽喉，不是你死就是我亡。", scores: { Isolation: 0, Coldness: 3, Predation: 3 } },
                { text: "摆出最狰狞的姿态并释放毒素威吓它，赌它因为害怕受重伤而主动让开。", scores: { Isolation: 1, Coldness: 2, Predation: 1 } },
                { text: "假装劣势受伤，诱使它大意进攻露出致命破绽后，一口给它反杀。", scores: { Isolation: 2, Coldness: 3, Predation: 3 } },
                { text: "这是个无意义的局。我在前几天跟它耗着不动圈好防线，靠我极低的消耗率把它耗死。", scores: { Isolation: 3, Coldness: 3, Predation: 1 } }
            ]
        },
        {
            id: 15,
            text: "这场极度压抑下潜测试即将结束，深水钟终于要带着你返回虚伪明亮的陆地。你的念头是：",
            options: [
                { text: "终于结束了。我在那一万米的黑暗里连一秒钟都待不了，我需要阳光和人群。", scores: { Isolation: -3, Coldness: -3, Predation: -2 } },
                { text: "在这黑暗的沉寂里，找回了我本真的极度理智，反而对回到复杂虚伪的人群感到抗拒。", scores: { Isolation: 3, Coldness: 2, Predation: 0 } },
                { text: "深潜过后，我学会了把深海的残忍和权谋用漂亮外皮包装，在陆地上继续赢下去。", scores: { Isolation: 1, Coldness: 3, Predation: 3 } },
                { text: "把下面看到的猎杀深埋心底。我回去就是那个温顺的职场人，绝不让人看出利齿。", scores: { Isolation: 2, Coldness: 3, Predation: 2 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        // Basic logic mapping to types based on thresholds
        if (scores.Predation >= 18 && scores.Coldness >= 25) {
            return 'ANGLERFISH';
        } else if (scores.Isolation >= 18 && scores.Predation <= 10) {
            return 'JELLYFISH';
        } else if (scores.Predation >= 20) {
            return 'SQUID'; // default high predation
        } else {
            return 'DRAGONFISH'; // default
        }
    },

    resultTypes: [
        {
            id: 'ANGLERFISH',
            title: '提灯恶鬼·深海巨型鮟鱇',
            tagline: '『我照亮你，是为了看清哪里最适合下口。』',
            description: '你的灵魂是一个绝对高级的猎杀局。在人类社会的法网下，你看起来可能极其迷人（你的发光灯笼），但你本质上极度利己且冷血。当有人因为你的光芒和人设靠近你时，他们并不知道自己已经进入了绞肉机的射程。\n\n[病危警告]：小心遭到全生态圈的免疫和反噬。当身边没有活水，你头顶的光只会照亮你自己的坟墓。',
            tags: ['#顶级猎手', '#操纵大师', '#绝对冰冷']
        },
        {
            id: 'JELLYFISH',
            title: '极寒避世者·无定形水母',
            tagline: '『在没有见证的黑暗里，我拥有绝对的完整。』',
            description: '你是一个终极精神孤岛。你身上有一种近乎非人的冷漠与通透，极其讨厌进入世俗的争抢。无论外界天塌地陷，你在自我构建的一万米深渊里，不用眼睛不用耳朵，也能极其滋润地自恰苟活。\n\n[病危警告]：麻木。过于剔除了生命里的痛苦与牵绊，最终会变成一具从未活过的透明浮游生物。',
            tags: ['#绝对防壁', '#无欲者', '#通透深魂']
        },
        {
            id: 'SQUID',
            title: '霸凌暴君·大王乌贼',
            tagline: '『我所触及的一切，皆为我的领海。』',
            description: '你是拥有极端控制欲和极强武力展示欲望的暴戾海神。你不需要那些阴暗隐匿的伪装，你喜欢直接用极其庞大的体型和触手碾碎所有阻挠者。你的每一次呼吸都充满了扩张、吞没和极度的霸权震慑。\n\n[病危警告]：树大招风。当你用恐怖去维系所有的关系与利益，必定会引来深渊里真正抹香鲸级别的巨兽与你同归于尽。',
            tags: ['#极端霸权', '#力之碾压', '#毁灭巨物']
        },
        {
            id: 'DRAGONFISH',
            title: '隐匿刺客·毒龙鱼',
            tagline: '『我潜伏了一生，只为了撕开喉咙的那一秒。』',
            description: '你是最阴险、耐力最恐怖的存在。你极其擅长在淤泥中像尸体一样一动不动地伪装，将自己的欲望和底牌压缩到极限，甚至假装自己极其弱小和没有威胁。但当猎物完全放松路过嘴边时，展现的那种暴血反差杀戮令人绝望。\n\n[病危警告]：长期在极深渊伪装，你可能已经精神极其变异。这让你甚至在安全带也无法信任任何人。',
            tags: ['#终极隐忍', '#毒牙致命', '#尸体伪装']
        }
    ]
};
