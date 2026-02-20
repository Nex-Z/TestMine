export const testData = {
    id: 'high-sensitivity-ultimate',
    title: '高敏感人群终极测写',
    description: '世界对你而言，是否总是开着最高清而且无法静音的感官放大器？打破“只是想太多”的偏见，15个生活场景深刻解析你的「感官超载」、「深度共情」与「过载内耗」指数。',
    ui: {
        primaryColor: '#00ffff',
        bgColorStart: '#001f3f',
        bgColorEnd: '#004d4d'
    },
    dimensions: [
        { id: 'SensoryOverload', name: '感官超载阈值' },
        { id: 'DeepEmpathy', name: '深度共情共振' },
        { id: 'OverprocessingFatigue', name: '过度加工内耗' }
    ],
    questions: [
        {
            id: 1,
            text: "周末去一个非常火爆、音乐极其嘈杂且人挤人的网红餐厅吃饭：",
            options: [
                { text: "非常兴奋并且喜欢这种热闹的氛围。", scores: { SensoryOverload: -3 } },
                { text: "吃完饭就会觉得身体有些发虚，需要回家充电。", scores: { OverprocessingFatigue: 1 } },
                { text: "一进去就感觉各种声音像针一样扎进脑子里，烦躁至极想要逃离。", scores: { SensoryOverload: 3 } },
                { text: "只觉得有些吵，但为了陪朋友可以完全忍受。", scores: { SensoryOverload: 1 } }
            ]
        },
        {
            id: 2,
            text: "和朋友聊天时，你最常经历的是：",
            options: [
                { text: "大大咧咧，经常不小心说错话自己都没发现。", scores: { DeepEmpathy: -3 } },
                { text: "瞬间捕捉到对方极其细微的表情变化，甚至能预判他下一句要说的话而小心配合。", scores: { DeepEmpathy: 3 } },
                { text: "聊完回家后，会在脑子里反复回放自己说过的某句话，懊恼是不是不够得体。", scores: { OverprocessingFatigue: 3 } },
                { text: "只专注于交流客观信息，不怎么解读弦外之音。", scores: { DeepEmpathy: -2 } }
            ]
        },
        {
            id: 3,
            text: "如果办公室里坐在不远处的同事稍微提高了一点音量开始争执：",
            options: [
                { text: "我完全不受影响，甚至可以一边听歌一边继续写代码。", scores: { SensoryOverload: -3 } },
                { text: "注意力会被全部吸走，根本绝对无法专注手头的任何工作。", scores: { SensoryOverload: 3 } },
                { text: "觉得空气中弥漫着紧绷的压抑气氛，连我自己的呼吸都不自觉放轻了，很窒息。", scores: { DeepEmpathy: 3 } },
                { text: "感到烦躁，觉得他们很没素质打扰到大家了。", scores: { OverprocessingFatigue: 1 } }
            ]
        },
        {
            id: 4,
            text: "看一部评价极高但是关于苦难悲剧结尾的深刻电影：",
            options: [
                { text: "觉得就是一部电影而已，看完去吃宵夜，对我没有丝毫影响。", scores: { DeepEmpathy: -3 } },
                { text: "看得很累，之后好几天情绪都会持续低落，仿佛自己就是主角。", scores: { DeepEmpathy: 3 } },
                { text: "一边看一边疯狂试图解析复杂的隐喻和深刻的社会痛点。", scores: { OverprocessingFatigue: 3 } },
                { text: "更喜欢看轻松爆米花大片，不喜欢看这种沉重的东西。", scores: { DeepEmpathy: -1 } }
            ]
        },
        {
            id: 5,
            text: "因为小瑕疵被上司当着两三个人的面极其轻微地批评了一句：",
            options: [
                { text: "极度无所谓。我知道怎么改就行了，左耳进右耳出。", scores: { OverprocessingFatigue: -3 } },
                { text: "表面平和，内心翻江倒海，那句刺耳的话会在随后一周内无数次在大脑里重播。", scores: { OverprocessingFatigue: 3 } },
                { text: "开始疯狂发散和自我否定，觉得上司不仅是觉得项目有问题，是对我整个人有意见。", scores: { OverprocessingFatigue: 3, DeepEmpathy: 1 } },
                { text: "只在乎丢脸的社会属性受损，并且想着怎么甩锅。", scores: { DeepEmpathy: -1 } }
            ]
        },
        {
            id: 6,
            text: "长假结束回到日常沟通高强度的工作环境：",
            options: [
                { text: "充满干劲，极其喜欢这种充满人气和交响的环境。", scores: { SensoryOverload: -2 } },
                { text: "光是接收各种信息的处理就觉得度日如年。", scores: { SensoryOverload: 3, OverprocessingFatigue: 1 } },
                { text: "前三天基本像电池报废，每天下班整个人都是散架的状态。", scores: { SensoryOverload: 3 } },
                { text: "只专注于完成工作，没有任何特别的感受。", scores: { DeepEmpathy: -2 } }
            ]
        },
        {
            id: 7,
            text: "对于衣物材质或室内环境的微小变化，例如标签扎人或空调低频噪音：",
            options: [
                { text: "完全感受不到，或者马上就忽略了。", scores: { SensoryOverload: -3 } },
                { text: "如果不能立刻解决掉这个刺激源，我会暴躁到抓狂。", scores: { SensoryOverload: 3 } },
                { text: "会尽力克制，但整个晚上的情绪和专注度都会被它严重分散。", scores: { SensoryOverload: 2, OverprocessingFatigue: 1 } },
                { text: "能感觉到，但觉得没必要大惊小怪。", scores: { SensoryOverload: -1 } }
            ]
        },
        {
            id: 8,
            text: "你如何评价自己对其他人情绪感受的准确认知程度？",
            options: [
                { text: "极高。我甚至能感知到他们自己都没察觉到的潜意识痛苦。", scores: { DeepEmpathy: 3 } },
                { text: "很高，但这也常常让我感觉自己在承载周围人的负能量垃圾。", scores: { DeepEmpathy: 3, OverprocessingFatigue: 1 } },
                { text: "一般。我只相信他们嘴里直接表达出来的部分。", scores: { DeepEmpathy: -2 } },
                { text: "很低。我经常被说是个木头人。", scores: { DeepEmpathy: -3 } }
            ]
        },
        {
            id: 9,
            text: "睡觉前，你的大脑最通常的状态是：",
            options: [
                { text: "一片空白，沾枕头三分钟内就能睡着。", scores: { OverprocessingFatigue: -3 } },
                { text: "被迫开启无尽的“人生反思录”和聊天细节复盘，越转越兴奋或懊恼。", scores: { OverprocessingFatigue: 3 } },
                { text: "只是偶尔会想想明天的工作计划而已。", scores: { OverprocessingFatigue: -1 } },
                { text: "必须要听着白噪音或冥想才能把过载的神经强行按住。", scores: { SensoryOverload: 2 } }
            ]
        },
        {
            id: 10,
            text: "当不得不做出一个在不同人之间做权衡取舍的重要决定时，你：",
            options: [
                { text: "雷厉风行，利益最大化原则，谁不高兴都不关我事。", scores: { DeepEmpathy: -3, OverprocessingFatigue: -3 } },
                { text: "极度痛苦，反复推演各种可能导致某方受重伤的情况，迟迟无法定夺。", scores: { DeepEmpathy: 3, OverprocessingFatigue: 3 } },
                { text: "会尽量找个大家都还能接受的中庸方案。但这也不算痛苦。", scores: { DeepEmpathy: 1 } },
                { text: "虽然难选，但确定之后就不会再回头想了。", scores: { OverprocessingFatigue: -2 } }
            ]
        },
        {
            id: 11,
            text: "对于欣赏复杂的艺术品、抽象画作或结构精密的古典乐：",
            options: [
                { text: "完全无法理解有什么好看或好听的，昏昏欲睡。", scores: { DeepEmpathy: -2, SensoryOverload: -1 } },
                { text: "能轻易被其中的层次感动到战栗，甚至会因为那种美感和悲剧性落泪。", scores: { DeepEmpathy: 3, SensoryOverload: 2 } },
                { text: "觉得是很不错的消遣，但也仅限于此。", scores: { DeepEmpathy: -1 } },
                { text: "偶尔能捕捉到一些灵感，但不会陷入太深。", scores: { DeepEmpathy: 1 } }
            ]
        },
        {
            id: 12,
            text: "如果你走进一个充满陌生人的局促拥挤的聚会场所：",
            options: [
                { text: "极度舒适，四处搭讪，我是这里的交际能手。", scores: { SensoryOverload: -3, OverprocessingFatigue: -2 } },
                { text: "立刻感觉到被无数的视线、气味和磁场挤压，只想转身就跑。", scores: { SensoryOverload: 3, DeepEmpathy: 2 } },
                { text: "找个不起眼的角落默默站着，假装看手机熬过这段时间。", scores: { OverprocessingFatigue: 2 } },
                { text: "无所谓，既不兴奋也不排斥。", scores: { SensoryOverload: -1 } }
            ]
        },
        {
            id: 13,
            text: "如果一件极不公平的事情发生在一个其实你不太熟的人身上：",
            options: [
                { text: "极其愤怒！我内心的正义感爆棚，甚至比当事人还要生气和痛苦。", scores: { DeepEmpathy: 3 } },
                { text: "有些同情，但过后由于与我无关也就忘了。", scores: { DeepEmpathy: -1 } },
                { text: "事不关己高高挂起，这世界本来就是这样。", scores: { DeepEmpathy: -3 } },
                { text: "理性分析他为什么会遇到这种事，有没有避免的可能。", scores: { OverprocessingFatigue: 1 } }
            ]
        },
        {
            id: 14,
            text: "当你的日程表突然被打乱，临时需要紧急应对好几件突发小事：",
            options: [
                { text: "习以为常，我的心脏巨大，拥抱混乱。", scores: { SensoryOverload: -3, OverprocessingFatigue: -3 } },
                { text: "神经系统彻底因为警报过载而宕机崩溃，甚至可能当场流眼泪或暴怒。", scores: { SensoryOverload: 3, OverprocessingFatigue: 3 } },
                { text: "会抱怨几句，但很快调整好状态一件件做。", scores: { OverprocessingFatigue: -1 } },
                { text: "立刻开启极其机械且高速的面无表情解决模式，不带任何感情。", scores: { DeepEmpathy: -2 } }
            ]
        },
        {
            id: 15,
            text: "最后直面内心：你曾经是不是因为感到自己“太敏感”而深深地痛恨过自己？",
            options: [
                { text: "无数次。我觉得这简直是诅咒，让我每天活得像受刑。", scores: { SensoryOverload: 3, DeepEmpathy: 2, OverprocessingFatigue: 3 } },
                { text: "曾经有，但现在我渐渐开始接纳并学着将其转化为洞察力的武器。", scores: { SensoryOverload: 1, DeepEmpathy: 3 } },
                { text: "不太懂你在说什么，我的生活很好啊。", scores: { SensoryOverload: -3, DeepEmpathy: -3, OverprocessingFatigue: -3 } },
                { text: "偶尔会觉得有点累，但这不至于拔高到“痛恨”的程度。", scores: { OverprocessingFatigue: 1 } }
            ]
        }
    ],
    calculateResult: (scores) => {
        let highest = 'SensoryOverload';
        let max = -999;
        for (const [k, v] of Object.entries(scores)) {
            if (v > max) { max = v; highest = k; }
        }
        if (scores.SensoryOverload < 0 && scores.DeepEmpathy < 0 && scores.OverprocessingFatigue < 0) {
            return 'ARMORED_CORE'
        }
        return highest;
    },

    resultTypes: [
        {
            id: 'SensoryOverload',
            title: '剥皮行者·感官超载',
            tagline: '『世界对你来说太吵、太亮也太刺痛了。连一片落叶都像雷鸣。』',
            description: '你的感官阀门彻底失灵，所有环境的原始刺激都未经任何过滤，极其粗暴甚至放大百倍后直接切入你的神经中枢。人潮拥挤、灯光闪烁或是衣物粗糙，对你而言都是实质性的物理攻击。这种长期的防御缺失导致了你精神常年游离在崩溃失序的极度边缘。你必须学会为自己打造绝对屏蔽的“无菌降噪舱”来维持系统的存活。',
            tags: ['#物理性刺痛感', '#人流恐惧症', '#噪音致死量']
        },
        {
            id: 'DeepEmpathy',
            title: '深渊镜像·极致共情',
            tagline: '『你能读懂全宇宙的悲喜，却唯独迷失了自己情绪的锚点。』',
            description: '你就是一个没有边界的超级海绵，极其轻易而且无法控制地吸附周遭一切人微小、深层甚至压抑的负面情绪垃圾。你卓越的洞察力让你成为完美的倾听者和理解者，但这也是你自我消亡的主因。你在体会过世界上所有人的痛苦后，已经分不清哪一滴眼泪才是真正属于自己的。',
            tags: ['#无护甲吸收', '#宇宙级同理心', '#无法对别人残忍']
        },
        {
            id: 'OverprocessingFatigue',
            title: '疲控枢纽·过度加工',
            tagline: '『你的大脑是一台永远不关机、发烫燃烧且全功率运转的旧服务器。』',
            description: '即使是别人随口的一句毫无意义的话，也需要在你内心的剧场里反复进行100次慢动作拆解。你通过对一切的过度解读与过度推演来防止任何可能的伤害，这种深层防备机制的代价正是极其严重的精神内耗。这些如同杂音般的思绪缠绕着你，让你的行动力几近瘫痪。',
            tags: ['#内心弹幕狂魔', '#睡前复盘导致失眠', '#思考量一万吨']
        },
        {
            id: 'ARMORED_CORE',
            title: '装甲巨核·绝对钝感',
            tagline: '『粗线条在这个极其复杂与残酷的世界中，是一种无与伦比的天赋。』',
            description: '你把这世界的微小波澜全部自动屏蔽。不需要理解深奥的言外之意，不必为了他人的苦难而过度共情伤怀，粗线条让你能够用最高效和轻松的状态度过一生。没有过度加工的内耗，你是天生的强心脏与行动派。',
            tags: ['#绝缘体', '#心大世界就大', '#从不精神内耗']
        }
    ]
};
