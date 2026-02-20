export const testData = {
    id: 'family-tie-ultimate',
    title: '原生家庭羁绊图谱 (终极剖析版)',
    description: '潜意识的刺青：童年如何一笔一划雕刻了今天的你？本测评利用深层依恋理论与家庭系统排列，通过极度窒息的情境题，解码你潜藏的“依恋恐惧”、“情绪独立度”与“代际创伤”。',
    ui: {
        primaryColor: '#D1D1D1',
        bgColorStart: '#EFEFEF',
        bgColorEnd: '#0A0A0A'
    },
    dimensions: [
        { id: 'Attachment', name: '依恋安全性' },
        { id: 'Independence', name: '情绪独立度' },
        { id: 'Trauma', name: '创伤强迫性重复' }
    ],
    questions: [
        {
            id: 1,
            text: "当你回想 10 岁以前的家庭餐桌，大多数时候那种隐秘的氛围是：",
            options: [
                { text: "一座随时会喷发的活火山。随便一句无心的话都可能导致勃然大怒，我连咀嚼都不敢发出声音。", scores: { Attachment: -2, Independence: -1, Trauma: 3 } },
                { text: "极度的冰冷与死寂。空气像凝固的铅，父母冷战，我不敢奢求任何关注。", scores: { Attachment: -3, Independence: -1, Trauma: 2 } },
                { text: "充满条件的表演秀。只有当我表现得极度乖巧时，才会听到赞赏，否则就是窒息的叹息。", scores: { Attachment: -1, Independence: -3, Trauma: 1 } },
                { text: "实实在在的人间烟火。虽然偶尔吵架，但食物是热的，有说有笑，我确信自己是被爱着的。", scores: { Attachment: 3, Independence: 2, Trauma: -2 } }
            ]
        },
        {
            id: 2,
            text: "在恋爱中，如果对方由于工作忙碌，整整一两天没有回复你的任何消息，你的潜意识反应是：",
            options: [
                { text: "陷入极度的恐慌。脑海里狂奔着他不爱我了的念头，疯狂发消息想要夺命连环call。", scores: { Attachment: -3, Independence: -2, Trauma: 1 } },
                { text: "表面装作毫不在乎，但内心筑起高墙。“既然你不理我，我也绝对不能倒贴”，甚至盘算先分手。", scores: { Attachment: -2, Independence: 0, Trauma: 2 } },
                { text: "觉得是不是自己前两天哪句话说错惹他生气了？开始极其痛苦地进行彻底的自我审查。", scores: { Attachment: -2, Independence: -3, Trauma: 1 } },
                { text: "虽然有点不爽，但基本能平稳做事。等他联系我时，直接坦诚表达“找不到你让我有点担心”。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 3,
            text: "小时候，当你打破了一个名贵花瓶（或犯了大错）时，你最真实的第一反应和受到的对待是：",
            options: [
                { text: "绝不可磨灭的恐惧。立刻撒谎掩盖，因为被发现迎接我的一定是毒打或极致恶毒的辱骂。", scores: { Attachment: -3, Independence: -1, Trauma: 3 } },
                { text: "极度的愧疚。他们用极其失望的眼神和“我们再辛苦你也是没用”的道德绑架，比挨打还痛。", scores: { Attachment: -1, Independence: -3, Trauma: 2 } },
                { text: "随便吧无所谓。反正只要我不惹出人命，他们根本没空管我。", scores: { Attachment: -1, Independence: 1, Trauma: 1 } },
                { text: "害怕但敢于承认。父母虽然生气但教我如何清理，并没有剥夺我作为小孩犯错的权利。", scores: { Attachment: 3, Independence: 2, Trauma: -2 } }
            ]
        },
        {
            id: 4,
            text: "你现在对自己的“完美主义”或者“讨好倾向上瘾”，最核心的毒源来自于：",
            options: [
                { text: "我必须光芒万丈、绝对正确，否则哪怕有那么一点瑕疵，我都不配被爱，我就会被随便丢掉。", scores: { Attachment: -3, Independence: -3, Trauma: 2 } },
                { text: "只要我永远不让任何人不高兴，永远做一个没脾气的好人，冲突和麻烦就不会找上我。", scores: { Attachment: -1, Independence: -3, Trauma: 3 } },
                { text: "我要把一切都死死掌控在手里，因为没有任何人可以依靠，我绝不能露出软弱的破绽。", scores: { Attachment: -2, Independence: 2, Trauma: 2 } },
                { text: "我其实早就接纳了自己的平庸。尽力就好，失败了我也可以坦然接受。", scores: { Attachment: 2, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 5,
            text: "如果除夕夜你通知父母今年无法回家过年，你最害怕面对的是：",
            options: [
                { text: "长达几个小时的电话咒骂，痛斥我自私自利、白眼狼，仿佛犯了滔天大罪。", scores: { Attachment: -1, Independence: -2, Trauma: 3 } },
                { text: "漫长叹息的苦情戏。“没关系，两老死在家里也没人管”，让你产生如凌迟般的内疚。", scores: { Attachment: -2, Independence: -3, Trauma: 2 } },
                { text: "只是冷淡地回了一句“知道了”，那种毫不在意的漠视感再次确认了你可有可无的错觉。", scores: { Attachment: -3, Independence: 0, Trauma: 1 } },
                { text: "我不会害怕。他们虽然失落，但绝对会关心我一个人在外面过得好不好，嘱咐我吃顿好的。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 6,
            text: "在职场上，如果你遇到了一个喜欢否定一切、当众羞辱你的极度强势上司，你会：",
            options: [
                { text: "瞬间被拉回童年被怒吼的恐惧中。双腿发软，大脑空白，只会低头认错甚至觉得是自己蠢。", scores: { Attachment: -2, Independence: -3, Trauma: 3 } },
                { text: "表面顺从如绵羊，内心积压毁灭性的愤怒，暗中收集黑料，哪怕同归于尽也要搞死他。", scores: { Attachment: -1, Independence: 1, Trauma: 3 } },
                { text: "戴上面具变成没有感情的干活机器，只要他不惹我核心利益，这只是份拿钱的工。", scores: { Attachment: 0, Independence: 2, Trauma: 1 } },
                { text: "清晰划定边界。私下平和警告，不行立刻拿着漂亮的业绩辞职走人，绝不停留毒圈。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 7,
            text: "回想选填志愿或毕业找工作等极其重要的人生转折点，你父母干预的底色是：",
            options: [
                { text: "这是他们的主场，我连呼吸权利都没。出于虚荣或傲慢，强行篡改了我的命运。", scores: { Attachment: -2, Independence: -3, Trauma: 2 } },
                { text: "无休止的情感勒索。如果我不选稳妥的路，他们就会天天哭闹甚至断绝关系。", scores: { Attachment: -3, Independence: -2, Trauma: 3 } },
                { text: "好像真的什么都不懂也不在意，只留我一个人在浩如烟海的资料里极其无助地盲选。", scores: { Attachment: -2, Independence: 1, Trauma: 1 } },
                { text: "把决定权百分百交给我。给建议但最终告诉我：“选你热爱的，大不了回家吃饭”。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 8,
            text: "当你需要极其强硬地拒绝别人极其无理的要求时，你会：",
            options: [
                { text: "心理负担极大。害怕一旦拒绝关系就断裂，最后往往是以牺牲自己的方式含泪答应。", scores: { Attachment: -3, Independence: -3, Trauma: 0 } },
                { text: "为了避免面对面冲突，编造极其蹩脚的谎言去绕开，或者干脆装死长达几天。", scores: { Attachment: -2, Independence: -1, Trauma: 1 } },
                { text: "表现出极其夸张、甚至伤人的愤怒姿态来拒绝，因为只有竖起刺才有力量说“不”。", scores: { Attachment: -1, Independence: 0, Trauma: 2 } },
                { text: "不需要愤怒也不内疚，看着对方平静地说：“这超出我的原则了，我帮不了你。”", scores: { Attachment: 3, Independence: 3, Trauma: -1 } }
            ]
        },
        {
            id: 9,
            text: "夜深人静时，如果你对“金钱”最底层见不得光的执念被剥开，那是：",
            options: [
                { text: "如果我没钱，就是一只可以被随意羞辱丢弃的野狗。金钱是我唯一抵御父母的盔甲。", scores: { Attachment: -2, Independence: 2, Trauma: 3 } },
                { text: "等我有钱了，我要砸在那些曾经看不起我的亲戚脸上，证明我不是个废物。", scores: { Attachment: -1, Independence: -3, Trauma: 2 } },
                { text: "钱会带来灾难。有钱家里像水蛭一样的亲人就会立马缠上我吸干我，我还不能喊痛。", scores: { Attachment: -2, Independence: 0, Trauma: 2 } },
                { text: "钱是重要的工具，能买来选择权和自由生活，但不需要附着那么多血淋淋的证明意义。", scores: { Attachment: 2, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 10,
            text: "回忆童年在家里独处时，你最常做的事是：",
            options: [
                { text: "像雷达一样听着楼梯口声音。一有动静立刻装作认真学习，不能被抓到一丝破绽。", scores: { Attachment: -1, Independence: -2, Trauma: 3 } },
                { text: "一个人躲在床底或者狭窄衣柜里，我喜欢那种被狭小极黑空间包裹着的绝境安全感。", scores: { Attachment: -2, Independence: 1, Trauma: 2 } },
                { text: "坐在电视机前长达一整天没人跟我说话，我早就学会了关闭情绪感知去习惯无人问津。", scores: { Attachment: -2, Independence: 1, Trauma: 1 } },
                { text: "把玩具铺满一地，就算一会要被念叨收拾，但也充分享受了一个孩子肆意妄为的天性。", scores: { Attachment: 3, Independence: 2, Trauma: -1 } }
            ]
        },
        {
            id: 11,
            text: "你内心深处怎么看待“婚姻和育儿”这件事？",
            options: [
                { text: "极度的恐惧。一想到我可能会变成父母那样的怪物，或者生下跟我一样充满创伤的小孩就抗拒。", scores: { Attachment: -3, Independence: 0, Trauma: 3 } },
                { text: "极度的渴望。想通过建立自己的家，去彻底修补我在原生家庭里从来没得到过的宠爱。", scores: { Attachment: -2, Independence: -2, Trauma: 1 } },
                { text: "世俗强制安排的交易。不抱希望，一旦有一点委屈随时离婚走人，绝不忍受。", scores: { Attachment: -1, Independence: 2, Trauma: 2 } },
                { text: "两个心智成熟的成年人，在清楚生活的枯燥基础之上，决定携手探索一场长线合作。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 12,
            text: "伴侣生了极其严重的大病，需要你长时间贴身伺候，你会：",
            options: [
                { text: "一边任劳任怨全权照顾，一边却因为失去自我空间，经常忍不住对他发无名邪火、冷嘲热讽。", scores: { Attachment: -1, Independence: -1, Trauma: 3 } },
                { text: "下意识恐慌和麻烦。极度排斥深度捆绑，尽可能塞钱用保姆护工取代自己的出现频率。", scores: { Attachment: -2, Independence: 1, Trauma: 2 } },
                { text: "感到一种近乎病态的满足感——“看吧，现在你极度虚弱彻底需要我了，你终于是我的了”。", scores: { Attachment: -3, Independence: -2, Trauma: 2 } },
                { text: "承担责任用心照顾，但在自己快要崩溃撑不住时，绝对会坦诚提出需要外界援助。", scores: { Attachment: 3, Independence: 3, Trauma: -1 } }
            ]
        },
        {
            id: 13,
            text: "在你心里，“眼泪”意味着什么？",
            options: [
                { text: "代表软弱和更残酷的惩罚。不管多疼多想死，我也绝对不会在任何人面前掉哪怕一滴眼泪。", scores: { Attachment: -2, Independence: 2, Trauma: 3 } },
                { text: "换取心软的武器。只要我哭得足够惨烈，再大的过错也能被暂时掩盖过去。", scores: { Attachment: -2, Independence: -2, Trauma: 1 } },
                { text: "是我一个人深夜锁在卫生间放开水龙头掩盖声音后，才能拥有几分钟崩溃释放的奢侈品。", scores: { Attachment: -1, Independence: -1, Trauma: 2 } },
                { text: "极其正常的情绪宣泄。在一个有安全感的人面前放肆大哭一点也不丢人。", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 14,
            text: "如果你现在偶然做错了一件小事（如打翻水杯或弄丢几百块钱），第一反应是：",
            options: [
                { text: "大脑瞬间启动防御。开始疯狂极其不耐烦地证明这绝对不是我的错，是别人或环境的问题。", scores: { Attachment: -1, Independence: -2, Trauma: 3 } },
                { text: "陷入一整天内耗。在心里用最刻薄的语言疯狂咒骂自己“你怎么连这点小事都做不好，废物”。", scores: { Attachment: -2, Independence: -3, Trauma: 2 } },
                { text: "觉得一切都非常倒霉，这就是我一直以来运气差的最好证明，甚至觉得活着没意思。", scores: { Attachment: -1, Independence: -2, Trauma: 1 } },
                { text: "第一秒清理水渍或者想想钱去哪了，五分钟内完全忘记这事。这点破事算什么？", scores: { Attachment: 3, Independence: 3, Trauma: -2 } }
            ]
        },
        {
            id: 15,
            text: "最后，给你在回忆里构建的那个童年老房子贴上一个标签，它是：",
            options: [
                { text: "一座满是刑具的审判庭。每一个房间都上演过我的屈辱和由于他们的无能制定的暴君法则。", scores: { Attachment: -3, Independence: -2, Trauma: 3 } },
                { text: "一座布满霉斑的地下冰窖。里面见不到阳光，也没有人哪怕愿意走过来问我要不要牵手。", scores: { Attachment: -3, Independence: 0, Trauma: 2 } },
                { text: "一座随时会引爆的地雷阵。为了生存，我必须学会读空气、察言观色地在这上面痛苦跳舞。", scores: { Attachment: -2, Independence: -3, Trauma: 3 } },
                { text: "一座也许简陋平凡，但门永远为我敞开、有灯光且飘着烟火气的避风港。", scores: { Attachment: 3, Independence: 3, Trauma: -3 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        // Evaluation based on the logic provided in markdown
        if (scores.Attachment <= -15 && scores.Independence <= -15) {
            return 'FRAGILE_DOLL';
        } else if (scores.Trauma >= 15 && scores.Independence >= 5) {
            return 'IRON_DEFENDER';
        } else if (scores.Attachment >= 20 && scores.Independence >= 20 && scores.Trauma <= -10) {
            return 'STURDY_TREE';
        } else if (scores.Trauma >= 10 && scores.Attachment <= -10) {
            return 'GHOST_CHILD';
        } else if (scores.Trauma >= 5 && scores.Independence <= -5) {
            return 'PLEASER_MARTYR';
        } else {
            return 'SCARRED_SURVIVOR'; // Fallback
        }
    },

    resultTypes: [
        {
            id: 'FRAGILE_DOLL',
            title: '易碎的讨好型布娃娃',
            tagline: '『如果我把所有的棱角都砍掉，你会不会愿意爱我一下？』',
            description: '你的童年剥夺了你确认自我价值的最基础底座。父母对你的爱是【极度有条件】且【吝啬】的。这导致成年的你，是一个彻底的自我价值虚无者。你在任何一段关系里都会本能地放低姿态，只要对方显露出一丁点不悦，你就会在内耗的地狱里来回煎熬。你害怕冲突，恐惧被弃。\n\n[病危警告]：不要再用一味的退让去换取虚假的和平！每一次你为了别人委曲求全，都是在朝那个受尽委屈的内心小孩开枪。',
            tags: ['#无尽讨好', '#极度内耗', '#恐弃症候群']
        },
        {
            id: 'IRON_DEFENDER',
            title: '竖满刀刃的铁壁防御者',
            tagline: '『任何试图深入了解我的人，必定怀揣恶意的匕首。』',
            description: '这是遭遇了极致家庭动荡或长期情感暴力后进化出的【回避型依恋】加【强权崇拜】变体。既然无法依靠任何人，你选择了极其偏激的独立。你不相信眼泪，你甚至鄙夷软弱，你将自己的心铸进钢铁之中。你可能在社会上极具竞争力，但在亲密关系中，一旦有人试图穿透伪装拥抱你真实的脆弱，你逃跑得比谁都快。\n\n[病危警告]：你的强悍是假的。这种近乎病态的防卫，本质上依然是你潜意识深处对再度遭遇背叛的极度恐惧。',
            tags: ['#绝对防御', '#拒绝眼泪', '#强权伪装']
        },
        {
            id: 'STURDY_TREE',
            title: '底盘极其稳固的生命树',
            tagline: '『我有底气接住世事无常，因为我深知自己配得上所有的好。』',
            description: '极其罕见且极其幸运！你拥有一对在关键期给了你完全、无条件的爱与自由的父母（又或者是你凭借后天的惊人毅力完成了终极自我治愈）。你拥有极高的安全型依恋底色，能坦荡地去爱，也能在丧失来临时平和地告别而不会觉得天崩地裂。你是所有破损灵魂都想要靠近的恒温火炉。',
            tags: ['#安全型依恋', '#治愈之源', '#无条件爱']
        },
        {
            id: 'GHOST_CHILD',
            title: '极度逃避的幽灵小孩',
            tagline: '『如果我连存在感都不留，就不会有人能伤害到我。』',
            description: '在布满霉斑的冰冷家庭中，你学会了最高级别的自我隐身术。父母长期的冷暴力或彻底的漠视，让你早早关闭了情绪雷达。你对外界极具防备感，但并不像铁壁防御者那样充满攻击性，你只是极其消极地躲在那片虚无里。\n\n[病危警告]：长久待在没有温度的深渊，你终将会丧失感知爱的器官。走出来，尝试在安全圈触碰真实。',
            tags: ['#情绪关闭', '#隐身术', '#情感切断']
        },
        {
            id: 'PLEASER_MARTYR',
            title: '牺牲成瘾的家庭殉道者',
            tagline: '『只有当我痛到流血的时候，你们才会看我一眼对不对？』',
            description: '你生活在充满感情勒索和变态控制的原生家庭里。你潜移默化地继承了“爱等同于牺牲和痛苦”的病态逻辑。你总是忍不住吸引那些索取无度的吸血鬼伴侣或者冷酷无情的朋友圈，因为只有在被消耗到枯竭时，你才觉得自己是“有用”的。\n\n[病危警告]：这种极具抖M体质的代际创伤复现，最终会把你所有的好运和健康彻底磨平。',
            tags: ['#情感勒索', '#受害者病态', '#吸血鬼体质']
        },
        {
            id: 'SCARRED_SURVIVOR',
            title: '伤痕累累却不认输的暴风幸存者',
            tagline: '『我依然带着满身的刺在走，但我发誓绝不重复他们的剧本。』',
            description: '你的原生家庭充满了阵痛和雷击，它给你留下了深重的疑心病和强烈的自我保护欲。但好在，绝境中你并未彻底屈服或者被同化。你跌跌撞撞地带着裂痕在社会中存活，你极其敏锐、复杂。你深知深渊在哪，所以在极力克制自己不变成父母那样的人。\n\n[病危警告]：神经永远紧绷的幸存者，给自己放个假吧。现在的你已经足够强大，那些过去的恶鬼早已追不上你了。',
            tags: ['#破壳抗争', '#警戒雷达', '#誓不低头']
        }
    ]
};
