/* 初始演示数据：24 条新年祝福 + 26 条楼中楼回复
 * 其中 6 条祝福使用「祝福贺卡」样式（#1 / #3 / #10 / #14 / #17 / #21），其余为素雅 plain；
 * 头像不写死在种子里，由引擎在归一化时按 昵称:id 稳定生成（匿名固定为面具）。
 * 时间集中在 2026-12-28 白天；点赞为演示用的种子账号；
 * 昵称/内容均为虚构，用于数据结构课程演示。 */

function iso(hm) { return '2026-12-28T' + hm + ':00+08:00'; }
function seedLikes(id, n) {
  const out = [];
  for (let i = 1; i <= n; i++) out.push('seed-like-' + id + '-' + i);
  return out;
}

const rawMessages = [
  { id: 1, nickname: '金海路的晚风', tag: '平安喜乐', time: '09:08', likes: 18, style: 'card', cardId: 'cream-letter',
    content: '愿 2027 的我们，早八不困、食堂不排队，晚风里都是好消息。' },
  { id: 2, nickname: '图书馆三楼常客', tag: '学业进步', time: '09:21', likes: 21,
    content: '新年愿望：把该看的书看完，把该写的论文写完，把想去的远方都走一遍。' },
  { id: 3, nickname: '考研人小周', tag: '考研上岸', time: '09:36', likes: 33, style: 'card', cardId: 'night-firework',
    content: '2027，一战成硕！愿每个在图书馆亮到最后的夜晚，都有回响。' },
  { id: 4, nickname: '干饭第一名', tag: '万事胜意', time: '09:52', likes: 14,
    content: '祝大家新的一年：辛耕园的饭不凉，杉锦苑的汤够热，日子有滋有味。' },
  { id: 5, nickname: '早八战神', tag: '学业进步', time: '10:05', likes: 17,
    content: '2027，拒绝拖延，从今晚早睡开始（不是）。祝大家考试顺利，门门满绩！' },
  { id: 6, nickname: '住在C区的猫', tag: '平安喜乐', time: '10:22', likes: 12,
    content: '希望新的一年宿舍热水准时，快递准时到，想见的人也能准时出现。' },
  { id: 7, nickname: '杉达小透明', tag: '身体健康', time: '10:40', likes: 9,
    content: '新的一年，少熬夜，多运动，按时吃饭。身体才是革命的本钱，大家都要健健康康！' },
  { id: 8, nickname: '金海湖的鱼', tag: '万事胜意', time: '10:58', likes: 15,
    content: '愿 2027 年的每一个小目标，都能像新年烟花一样，砰地一下实现。' },
  { id: 9, nickname: '计算机学院打工人', tag: '学业进步', time: '11:15', likes: 22,
    content: '希望代码一次跑通，bug 少一点，offer 多一点，头发也多一点！' },
  { id: 10, nickname: '想去看海', tag: '友谊长存', time: '11:33', likes: 19, style: 'card', cardId: 'ink-plum',
    content: '谢谢陪我走过 2026 的朋友们。2027，我们还要一起吃饭、一起看海、一起成为更好的人。' },
  { id: 11, nickname: '概率论幸存者', tag: '学业进步', time: '11:50', likes: 11,
    content: '祝所有被概率论折磨过的同学，新的一年都能算对每一道题，也能选对每一条路。' },
  { id: 12, nickname: '大一新同学', tag: '万事胜意', time: '12:12', likes: 10,
    content: '来到杉达的第一年，认识了很多很好的人。希望 2027 继续勇敢，继续闪闪发光。' },
  { id: 13, nickname: '金海路夜跑人', tag: '身体健康', time: '12:35', likes: 8,
    content: '2027 继续夜跑！希望体育馆的灯多亮一会儿，运动场的风温柔一点。' },
  { id: 14, nickname: '图书馆靠窗位', tag: '考研上岸', time: '13:00', likes: 16, style: 'card', cardId: 'jade-bamboo',
    content: '给 2027 考研的学长学姐加油，也给自己打气：慢慢来，比较快。' },
  { id: 15, nickname: '不想起名', tag: '平安喜乐', time: '13:24', likes: 13,
    content: '新年愿望很朴素：家人平安，朋友顺遂，自己开心，世界和平。' },
  { id: 16, nickname: '小满', tag: '友谊长存', time: '13:48', likes: 7,
    content: '希望我们的友谊像新年的春联一样，红红火火，年年都在。' },
  { id: 17, nickname: '草莓蛋糕', tag: '平安喜乐', time: '14:10', likes: 20, style: 'card', cardId: 'peach-blossom',
    content: '祝大家 2027 甜度超标，烦恼清零，快乐和好运都像快递一样准时抵达。' },
  { id: 18, nickname: '论文人', tag: '学业进步', time: '14:32', likes: 12,
    content: '希望 2027 的论文顺利通过，答辩不紧张，导师的修改意见温柔一点。' },
  { id: 19, nickname: '杉达干饭王', tag: '万事胜意', time: '14:55', likes: 6,
    content: '新年 flag：把学校周边好吃的都打卡一遍。欢迎大家给我推荐！' },
  { id: 20, nickname: '夜猫子', tag: '身体健康', time: '15:18', likes: 5,
    content: '新的一年，希望我们都能在十二点前放下手机，做个元气满满的人。晚安，2027。' },
  { id: 21, nickname: '想回家过年', tag: '平安喜乐', time: '15:40', likes: 18, style: 'card', cardId: 'red-gold',
    content: '抢票顺利，回家顺利，团圆饭热热闹闹。祝大家都能和最想见的人一起跨年。' },
  { id: 22, nickname: '初级韩国语学员', tag: '学业进步', time: '15:58', likes: 8,
    content: '2027，韩语进步一点点，单词多背一点点，TOPIK 分数高一点，快乐多很多点！' },
  { id: 23, nickname: '数据科学小萌新', tag: '考研上岸', time: '16:15', likes: 9,
    content: '新的一年，希望自己的数据分析之路越走越顺，也祝所有追梦的人都得偿所愿。' },
  { id: 24, nickname: '匿名同学', tag: '友谊长存', time: '16:32', likes: 6, anonymous: true,
    content: '谢谢你出现在我的 2026。2027，也请多多指教呀。' }
];

const rawReplies = [
  { id: 101, messageId: 1, parentReplyId: null, nickname: '金海湖的鱼', time: '09:15',
    content: '晚风里都是好消息，这句我好喜欢！' },
  { id: 102, messageId: 1, parentReplyId: 101, nickname: '金海路的晚风', time: '09:17',
    content: '借你吉言，一起等好消息！' },
  { id: 103, messageId: 2, parentReplyId: null, nickname: '考研人小周', time: '09:28',
    content: '把想去的远方都走一遍，太浪漫了。' },
  { id: 104, messageId: 2, parentReplyId: 103, nickname: '图书馆三楼常客', time: '09:31',
    content: '那就从 2027 的第一场旅行开始！' },
  { id: 105, messageId: 3, parentReplyId: null, nickname: '图书馆靠窗位', time: '09:42',
    content: '同一个自习室的战友，2027 一起上岸！' },
  { id: 106, messageId: 3, parentReplyId: 105, nickname: '考研人小周', time: '09:45',
    content: '并肩作战，顶峰相见！' },
  { id: 107, messageId: 3, parentReplyId: 106, nickname: '小满', time: '09:48',
    content: '带上我带上我，2027 顶峰相见！' },
  { id: 108, messageId: 4, parentReplyId: null, nickname: '杉达干饭王', time: '09:58',
    content: '辛耕园和杉锦苑都被你点名了，哈哈。' },
  { id: 109, messageId: 5, parentReplyId: null, nickname: '图书馆三楼常客', time: '10:12',
    content: '拒绝拖延 +1，今晚一定早睡！' },
  { id: 110, messageId: 5, parentReplyId: 109, nickname: '早八战神', time: '10:14',
    content: '哈哈，明晚再说一次。' },
  { id: 111, messageId: 6, parentReplyId: null, nickname: '金海湖的鱼', time: '10:28',
    content: '快递准时到太重要了！' },
  { id: 112, messageId: 8, parentReplyId: null, nickname: '想去看海', time: '11:04',
    content: '愿你的每个小目标都砰砰实现！' },
  { id: 113, messageId: 9, parentReplyId: null, nickname: '小满', time: '11:22',
    content: '祝 offer 多多，头发也多多！' },
  { id: 114, messageId: 9, parentReplyId: 113, nickname: '计算机学院打工人', time: '11:25',
    content: '那我要把这条祝福转给编译器。' },
  { id: 115, messageId: 10, parentReplyId: null, nickname: '金海路的晚风', time: '11:40',
    content: '一起吃饭、一起看海、一起变好，说定了！' },
  { id: 116, messageId: 10, parentReplyId: 115, nickname: '想去看海', time: '11:43',
    content: '说定了，暑假就去看海！' },
  { id: 117, messageId: 11, parentReplyId: null, nickname: '考研人小周', time: '11:58',
    content: '算对每一道题，也选对每一条路，说得好！' },
  { id: 118, messageId: 12, parentReplyId: null, nickname: '杉达干饭王', time: '12:20',
    content: '欢迎来到杉达，2027 继续闪闪发光！' },
  { id: 119, messageId: 14, parentReplyId: null, nickname: '图书馆靠窗位', time: '13:08',
    content: '慢慢来，比较快。谢谢你的鼓励！' },
  { id: 120, messageId: 15, parentReplyId: null, nickname: '草莓蛋糕', time: '13:32',
    content: '家人平安、朋友顺遂、自己开心，这些愿望都会实现！' },
  { id: 121, messageId: 17, parentReplyId: null, nickname: '想回家过年', time: '14:18',
    content: '甜度超标 +1，烦恼清零！' },
  { id: 122, messageId: 17, parentReplyId: 121, nickname: '草莓蛋糕', time: '14:21',
    content: '快乐和好运一起准时抵达～' },
  { id: 123, messageId: 18, parentReplyId: null, nickname: '不想起名', time: '14:40',
    content: '论文顺利通过，答辩不紧张，加油！' },
  { id: 124, messageId: 19, parentReplyId: null, nickname: '干饭第一名', time: '15:05',
    content: '推荐辛耕园的番茄牛腩饭！' },
  { id: 125, messageId: 21, parentReplyId: null, nickname: '杉达小透明', time: '15:48',
    content: '抢票顺利，回家团圆！' },
  { id: 126, messageId: 21, parentReplyId: 125, nickname: '想回家过年', time: '15:51',
    content: '已经定好闹钟准备抢票了！' }
];

const messages = rawMessages.map(m => {
  const out = {
    id: m.id,
    nickname: m.nickname,
    anonymous: !!m.anonymous,
    tag: m.tag,
    content: m.content,
    createdAt: iso(m.time),
    clientId: 'seed-device-' + m.id,
    likes: seedLikes(m.id, m.likes)
  };
  /* 只给贺卡样式的 6 条加 style/cardId，其余交给引擎默认 plain */
  if (m.style) { out.style = m.style; out.cardId = m.cardId; }
  return out;
});

const replies = rawReplies.map(r => ({
  id: r.id,
  messageId: r.messageId,
  parentReplyId: r.parentReplyId,
  nickname: r.nickname,
  anonymous: false,
  content: r.content,
  createdAt: iso(r.time),
  clientId: 'seed-reply-device-' + r.id
}));

module.exports = {
  meta: {
    title: '岁岁有言 · 2027 新年留言墙',
    subtitle: '数据结构课程设计 · 小组项目',
    seededAt: '2026-12-28T09:00:00+08:00'
  },
  messages,
  replies,
  pending: [],
  nextMsgId: 25,
  nextReplyId: 201,
  nextPendingId: 1
};
