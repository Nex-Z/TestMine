export const testData = {
    id: 'office-animal-ultimate',
    title: '生死局职场生态位探测',
    description: '真实的写字楼是一座没有硝烟的黑暗丛林。精准榨出你的“向上管理天赋”、“背锅护甲”和“硬核变现执行力”。测完这一票，看清是谁在踩着你的尸体往上爬。',
    ui: {
        primaryColor: '#F8CDDA',
        bgColorStart: '#1D2B64',
        bgColorEnd: '#000000'
    },
    dimensions: [
        { id: 'Politics', name: '权力捕食术' },
        { id: 'Resilience', name: '极限反杀力' },
        { id: 'Execution', name: '硬核突围值' }
    ],
    questions: [
        {
            id: 1,
            text: "大老板越过直系总监交给你一份可能导致总监下台的黑料核查任务。你会：",
            options: [
                { text: "极其兴奋，立刻像疯狗一样去挖自己直系老大的黑料递上去去领赏。", scores: { Politics: -2, Execution: 0, Resilience: -1 } },
                { text: "陷入惊恐和极度纠结。怕得罪大老板也怕被总监发现报复，消极磨洋工。", scores: { Politics: -3, Execution: -2, Resilience: -2 } },
                { text: "脸色不变接下，转身立刻约直系总监私下见面将指令和盘托出，暗示“我站你这边”。", scores: { Politics: 3, Execution: 0, Resilience: 2 } },
                { text: "表面完美接下，暗中将最致命黑料压在自己手里作为终极筹码。进可要挟总监，退可邀功。", scores: { Politics: 3, Execution: 1, Resilience: 3 } }
            ]
        },
        {
            id: 2,
            text: "隔壁部门的核心中层因为妒忌，故意卡你们一个最关键的技术节点，眼看整个项目要在明早被毁，你：",
            options: [
                { text: "在群里疯狂艾特对方大骂，然后发一大段小作文控诉他没有职业道德。", scores: { Politics: -2, Execution: 0, Resilience: -1 } },
                { text: "不要尊严地求他，私下给他发巨大红包甚至请吃饭，只要他能现在高抬贵手。", scores: { Politics: 1, Execution: -1, Resilience: -1 } },
                { text: "连夜找外包极其强悍地临时用一套绕开他们的降维打击代码跑通，明天当众羞辱他的无能。", scores: { Politics: -1, Execution: 3, Resilience: 2 } },
                { text: "花10分钟收集完全部他恶意阻挠的证据，凌晨直接抄送最高总裁并加上他的老大，拉满威慑。", scores: { Politics: 3, Execution: 1, Resilience: 3 } }
            ]
        },
        {
            id: 3,
            text: "新空降的领导为了立威，连续三周在会议上用极其恶毒的脏字羞辱你的方案。你的反应是：",
            options: [
                { text: "当场失控拍桌子大吼老子不干了，把资料砸到他脸上，直接滚蛋。", scores: { Politics: -2, Execution: -1, Resilience: -2 } },
                { text: "像个被毒打的鹌鹑一样低头任由羞辱，结束后躲进洗手间偷偷抹眼泪。", scores: { Politics: -3, Execution: -2, Resilience: -3 } },
                { text: "完美假笑主动求教。但暗中已摸透他的财务假账等死穴，准备一击送他进局子。", scores: { Politics: 3, Execution: 0, Resilience: 3 } },
                { text: "全程面无表情。第二天甩出一份让竞品都呼不可思议的超神方案，用硬核实力封住他的脏嘴。", scores: { Politics: 0, Execution: 3, Resilience: 2 } }
            ]
        },
        {
            id: 4,
            text: "公司效益恶化需要裁员 50%。为了在这个绝望时期不被裁掉，你会拿出什么终极底牌？",
            options: [
                { text: "掌握了最底层的超级系统账号/最高级客户名单，没了我公司这个月就会瘫痪。", scores: { Politics: 0, Execution: 3, Resilience: 1 } },
                { text: "我和掌握生杀大权的那几个VP有着极深私交，甚至知道他们很多见不得光的灰色利益交换。", scores: { Politics: 3, Execution: 0, Resilience: 1 } },
                { text: "全组最恶心最累没人干的脏活全是我的，裁谁也不会裁我，我是无可替代的完美炮灰。", scores: { Politics: 0, Execution: -1, Resilience: -2 } },
                { text: "早就暗结了几个核心兄弟，一旦裁我，我们将带走全组并成立高度竞争的公司干翻这里。", scores: { Politics: 1, Execution: 2, Resilience: 3 } }
            ]
        },
        {
            id: 5,
            text: "你熬夜吐血做出来的千万级大项目，主管竟然把 90% 的功绩算到了他平时最偏袒的“马屁精”头上。",
            options: [
                { text: "气到发抖，但我太懦弱了，决定从此开摆变成摸鱼废人。", scores: { Politics: -2, Execution: -2, Resilience: -3 } },
                { text: "不敢在会上翻脸，但事后跑到 HR 那里详细哭诉不公，希望公司制度主持公道。", scores: { Politics: -2, Execution: 0, Resilience: -1 } },
                { text: "当场切断他PPT。放出带有铁证的背书资料，当着高层直问“您说的这份功劳是如何产生的”。", scores: { Politics: -1, Execution: 2, Resilience: 2 } },
                { text: "保持沉默。因为我已经拿着辉煌数据和猎头谈妥了竞对翻倍的Leader岗，走时还要带走核心团队。", scores: { Politics: 3, Execution: 1, Resilience: 3 } }
            ]
        },
        {
            id: 6,
            text: "你所在部门经历高层派系斗争，你目前站队的老派系眼看就要彻底战败倒台了：",
            options: [
                { text: "绝不背叛！誓死效忠老领导，跟着他一起悲壮地滚出公司或者坐冷板凳。", scores: { Politics: -3, Execution: 1, Resilience: 0 } },
                { text: "瑟瑟发抖不敢动，像待宰羔羊等待敌对派系清算。", scores: { Politics: -2, Execution: -1, Resilience: -2 } },
                { text: "在老派系凉透前，带着战略机密极其果断投奔敌对阵营，成为绞杀前东家最强带路党。", scores: { Politics: 3, Execution: 1, Resilience: 1 } },
                { text: "我从不站队，我手里的逆天算法是他们立刻需要的。无论是谁赢了都得花重金拉拢我。", scores: { Politics: 1, Execution: 3, Resilience: 2 } }
            ]
        },
        {
            id: 7,
            text: "一起抽烟的极其信任的好战友，在一次重大失误后竟公开极其无耻地甩锅给你。",
            options: [
                { text: "巨大悲愤。当场背黑锅，然后下班拉着他大哭大闹质问为什么要背叛。", scores: { Politics: -3, Execution: 0, Resilience: -2 } },
                { text: "立刻找微弱技术数据极力辩白，但在他有备而来的口头上极其吃亏，落个满身脏水。", scores: { Politics: -1, Execution: 1, Resilience: -1 } },
                { text: "把他擦边球黑账极其精准匿名发到合规部。要我背小锅，我就要你职业生涯灰飞烟灭。", scores: { Politics: 3, Execution: 0, Resilience: 3 } },
                { text: "不发一言。因为在察觉异动瞬间，我已经把责任豁免和他的失误审计发给了核心高管。", scores: { Politics: 2, Execution: 2, Resilience: 3 } }
            ]
        },
        {
            id: 8,
            text: "深夜11点，大群里老板因为一单业务黄了，疯狗般无差别辱骂所有人。",
            options: [
                { text: "有骨气地在群里回敬一段小作文痛骂他人品，然后极其爽快拉黑下楼吃夜宵。", scores: { Politics: -2, Execution: 0, Resilience: -1 } },
                { text: "吓得心跳加速，开始担心明天上班会不会因为左脚踏入公司而被开除。", scores: { Politics: -2, Execution: -1, Resilience: -2 } },
                { text: "和其他人一样假惺惺回复极其驯服的“收到，万分抱歉”，以此换取不用再挨骂。", scores: { Politics: 1, Execution: 0, Resilience: 0 } },
                { text: "不仅没回复，且在这个时间点正好完成了老板最在乎的极难副线任务。带进度截图私信，瞬间邀功。", scores: { Politics: 2, Execution: 3, Resilience: 2 } }
            ]
        },
        {
            id: 9,
            text: "在职场里，你认为“道德底线”这四个字的定义是：",
            options: [
                { text: "绝对神圣不可侵犯。刀架在脖子上，我也绝不干半点违背良知或伤人的事。", scores: { Politics: -3, Execution: 1, Resilience: 0 } },
                { text: "只要能保证合法利益就行，我不想惹事，但也别逼我。", scores: { Politics: 0, Execution: 0, Resilience: 1 } },
                { text: "在极特殊、极大概率不被抓到的极端利益前，是非常值得抛售的变现资产。", scores: { Politics: 3, Execution: -1, Resilience: 0 } },
                { text: "懦夫掩饰无能的遮羞布而已。在商场，活下来的唯一的底线那就是我的实力。", scores: { Politics: 1, Execution: 3, Resilience: 2 } }
            ]
        },
        {
            id: 10,
            text: "连续高压熬夜两月后你在卫生间突然心绞痛黑屏，而五分钟后有个生死攸关的合同要签。",
            options: [
                { text: "管不了那么多了！老子就算猝死在这，也不能让百亿合同飞了，爬出去签了它。", scores: { Politics: -1, Execution: 3, Resilience: -3 } },
                { text: "极其惊吓，马上叫120。工作算个屁，我死了老板只花五万就在这工位招个更年轻的。", scores: { Politics: 1, Execution: -2, Resilience: 2 } },
                { text: "立刻让信任副手全权代签。合同绝不能飞，但我也绝不把命搭进去。", scores: { Politics: 2, Execution: 1, Resilience: 2 } },
                { text: "被担架抬出去瞬间交代秘书将此事做成极其悲壮惨烈的公关热搜，以便病好博取更大权柄。", scores: { Politics: 3, Execution: -1, Resilience: 3 } }
            ]
        },
        {
            id: 11,
            text: "新招的一个高管有着庞大家庭背景但纯粹是个蠢货。作为平级：",
            options: [
                { text: "鄙视他，极其不配合他的任何动作，处处流露不屑与二世祖共事的清高。", scores: { Politics: -2, Execution: 0, Resilience: -1 } },
                { text: "像供着祖宗一样疯狂拍马屁，帮他处理所有脏活累活只愿能喝一口汤。", scores: { Politics: 1, Execution: -1, Resilience: 0 } },
                { text: "极尽温柔地捧杀他，故意鼓励他在致命问题上越权决策。等他捅大篓子再以救世主姿态接管残局。", scores: { Politics: 3, Execution: 0, Resilience: 2 } },
                { text: "完全无视。我的业务护城河挖得极深，哪怕神仙来了也别想渗透我的核心模型办成。", scores: { Politics: 0, Execution: 3, Resilience: 1 } }
            ]
        },
        {
            id: 12,
            text: "面对职场中那个笑嘻嘻、从不吵架、到处发零食的好好先生同事，你会：",
            options: [
                { text: "觉得他是个极其善良的大好人，完全掏心掏肺甚至跟他合盘托出一些机密抱怨。", scores: { Politics: -3, Execution: 0, Resilience: -1 } },
                { text: "不在意。就是一个毫无存在感也不会成为强劲对手的普通人而已。", scores: { Politics: -1, Execution: 0, Resilience: 0 } },
                { text: "极其警惕。斗兽场里毫无杀伤力信号的人，往往是最狠、背后捅刀不留指纹的笑面虎。", scores: { Politics: 3, Execution: 0, Resilience: 2 } },
                { text: "直接无视。这种地方没有雷霆手段，光靠给人发薯片创造不了半毛钱绩效。", scores: { Politics: -1, Execution: 2, Resilience: 0 } }
            ]
        },
        {
            id: 13,
            text: "晋升述职季中，如果只有3分钟电梯时间你能和掌握生杀大权的老板单独共处，你会说什么？",
            options: [
                { text: "极度紧张尴尬，只打个招呼“张总好”，满头大汗盯着楼层数逃走。", scores: { Politics: -3, Execution: -1, Resilience: -2 } },
                { text: "疯狂语无伦次地背诵我熬了多少夜、加了多少班、做出了哪些极度牛逼的项目。", scores: { Politics: -1, Execution: 2, Resilience: 0 } },
                { text: "先说一句直击痛点的无敌共情拉近距离，然后在当中极其不露痕迹植入我方不可拒绝利益点。", scores: { Politics: 3, Execution: 0, Resilience: 2 } },
                { text: "极度冷静在30秒内概括这套新逻辑下个季度能带来多少亿现金流，剩下两分半等他求方案。", scores: { Politics: 1, Execution: 3, Resilience: 2 } }
            ]
        },
        {
            id: 14,
            text: "有一天你爬到了公司权力顶端，往下看泥潭里撕咬的年轻人，你想的是：",
            options: [
                { text: "极大悲悯。尽早打破这套恶臭规则，创造一个极其公平纯粹的生态图。", scores: { Politics: -2, Execution: 1, Resilience: -1 } },
                { text: "极度享受操控把下面全当提线木偶的巅峰权势快感，他们互撕越凶我的位置越稳。", scores: { Politics: 3, Execution: 0, Resilience: 2 } },
                { text: "有什么可同情，我当年不也是踩着无数骨头杀出一条血路出来的吗，这是规律。", scores: { Politics: 0, Execution: 2, Resilience: 3 } },
                { text: "极速操作变现套现离场。跟虫子玩权力游戏毫无意义，换大豪宅躺平才是极致。", scores: { Politics: 1, Execution: 2, Resilience: 1 } }
            ]
        },
        {
            id: 15,
            text: "最后，非要用10年寿命去交换这里的一样东西，你绝不眨眼换取的是：",
            options: [
                { text: "一个拥有极大权力极难被挑战的深厚背景盘子，可以随心所欲抹杀掉看不顺眼的贱人。", scores: { Politics: 3, Execution: -1, Resilience: 1 } },
                { text: "一套外星植入般极度降维打击的天才大脑内核。不再需要社交纯凭产出躺平余生。", scores: { Politics: -1, Execution: 3, Resilience: -1 } },
                { text: "极度无敌的钝感与抗毒性。任何倒闭辱骂破产，都绝对无法在心里留下一丝波澜的极致宁静。", scores: { Politics: 0, Execution: 0, Resilience: 3 } },
                { text: "绝不交换！为了破公司破事去牺牲老子哪怕一天的命，都是极度的脑残。", scores: { Politics: -1, Execution: -1, Resilience: 2 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        if (scores.Execution >= 18 && scores.Politics >= 15 && scores.Resilience >= 15) {
            return 'SILVERBACK_GORILLA';
        } else if (scores.Politics >= 18 && scores.Execution <= 5) {
            return 'TOXIC_FOX';
        } else if (scores.Resilience >= 18 && scores.Execution >= 15 && scores.Politics < -5) {
            return 'HONEY_BADGER';
        } else if (scores.Politics <= -15 && scores.Execution <= -10) {
            return 'SACRIFICAL_LAMB';
        } else if (scores.Politics >= 10 && scores.Execution <= -5 && scores.Resilience <= -5) {
            return 'BLOOD_LEECH';
        } else {
            return 'CORPORATE_MERCENARY';
        }
    },

    resultTypes: [
        {
            id: 'SILVERBACK_GORILLA',
            title: '万骨枯王座·银背大猩猩',
            tagline: '『游戏从来没有规则，直到我颁布了规则。』',
            description: '这是职场生态的终极统治者构型。你绝对的可怕。你身上融合了野兽般的极致业务撕裂能力，以及极其肮脏厚黑的权臣手腕。你不会因为仁慈而手软，哪怕面对最强的构陷，你也能在极刑中翻盘把对手极其残酷地送下地狱。\n\n[核心危机]：你身边早已没有任何一个敢说真话的人了。小心高处不胜寒，极致的刚强在遭遇背刺时容易瞬间脆断。',
            tags: ['#绝对统治', '#雷霆手腕', '#没有底线']
        },
        {
            id: 'TOXIC_FOX',
            title: '深渊权臣·赤锦毒狐',
            tagline: '『我最欣赏你们拼死干活后，成果印上我名字的蠢样。』',
            description: '权谋与甩锅的绝对宗师。如果说别人是来打工的，你纯粹是来这玩《甄嬛传》的。你的“嗅觉”极其灵敏，任何风浪刚起你早就找好了极其稳妥的山头避雨，且死道友不死贫道。\n\n[核心危机]：极度空心化。一旦遭遇不讲人情、只看机器硬核交付能力的公司大清洗战役，你的各种小聪明将变成可笑的小丑。',
            tags: ['#顶级甩锅', '#宫斗王者', '#借刀杀人']
        },
        {
            id: 'HONEY_BADGER',
            title: '绝境狂徒·平头蜜獾',
            tagline: '『我不懂你们那些弯弯绕绕，我只想把在座各位全干趴下。』',
            description: '你是一个完全不懂人情世故、但抗击打和攻坚能力达到变态级别的猛将。只要谁敢动你，哪怕是公司高管，你也会红着眼跟他撕咬到底。你不服输，极度热血也极其天真。\n\n[核心危机]：极容易成为高权重者斗争下的超级打手或替死鬼。一味用头撞南墙，最后往往头破血流死在离成功一步之遥的暗沟里。',
            tags: ['#无脑猛干', '#至死方休', '#职场孤狼']
        },
        {
            id: 'SACRIFICAL_LAMB',
            title: '案板上的祭品·被献祭的温羊',
            tagline: '『如果退一步能海阔天空，为什么大家都逼到了悬崖？』',
            description: '极其不幸，在这个暗黑森林里，你是处于食物链最底端的猎物。你不仅技术能力较弱无法形成不可替代性，在职场厚黑学上更是像白纸一般软弱。面对甩锅和欺压，你除了消化内耗，毫无反手之力。\n\n[核心危机]：你就是别人往上爬最完美的垫脚石和替死鬼。必须立刻学会长出獠牙，否则你迟早抑郁。',
            tags: ['#极品背锅侠', '#绵软无力', '#食物链底端']
        },
        {
            id: 'BLOOD_LEECH',
            title: '暗中吸血水蛭',
            tagline: '『只要我附着的宿主不死，我就能永远优雅地掠夺。』',
            description: '毫无真才实学，却拥有着极其恶毒的心术和向上攀附能力。你极其懂得找寻团队中最强大的“主机”进行情感操控和吸血，榨干别人的成果包装成自己的汇报。\n\n[核心危机]：一旦宿主阵亡或者核心骨干集体爆发，你将瞬间成为被整个公司联手剿灭的祭旗品。',
            tags: ['#窃取果实', '#攀附宿主', '#极度虚伪']
        },
        {
            id: 'CORPORATE_MERCENARY',
            title: '冷血猎手·独立雇佣兵',
            tagline: '『我不交朋友，也不结仇。只拿钱，办最狠的事。』',
            description: '你极其冷漠理智，具备强悍的专业实力但对权力斗争毫无兴趣。你把自己当做明码标价的超级武器，谁给的钱多就帮谁干爆一切。不会被道德绑架，也不吃画大饼的那套。\n\n[核心危机]：因为缺乏向上的权力庇护，遇到极端的宏观裁员环境，很容易被人联手切掉。',
            tags: ['#金钱至上', '#拔刀无情', '#极致专业']
        }
    ]
};
